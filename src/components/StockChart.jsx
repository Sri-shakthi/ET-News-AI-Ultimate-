import { useState, useMemo } from 'react';
import {
  ComposedChart, Line, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts';
import { cn } from '@/lib/utils';

const RANGES = ['1D', '1W', '1M', '1Y'];

function generateData(range, basePrice, isNegative) {
  const points = { '1D': 20, '1W': 7, '1M': 30, '1Y': 52 };
  const n = points[range];
  const labels = {
    '1D': Array.from({ length: n }, (_, i) => `${9 + Math.floor(i * 6.5 / n)}:${String(Math.floor((i * 390 / n) % 60)).padStart(2, '0')}`),
    '1W': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    '1M': Array.from({ length: n }, (_, i) => `${i + 1}`),
    '1Y': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].concat(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].slice(0, n - 12)),
  };
  const seed = isNegative ? -1 : 1;
  let price = basePrice * (range === '1Y' ? 0.72 : range === '1M' ? 0.92 : range === '1W' ? 0.97 : 1.02);
  return Array.from({ length: n }, (_, i) => {
    price = price + (Math.random() - 0.48) * (basePrice * 0.012) * seed;
    return {
      label: labels[range][i] || `${i}`,
      price: parseFloat(price.toFixed(2)),
      volume: Math.floor(Math.random() * 800000 + 200000),
    };
  });
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-xs">
      <p className="text-muted-foreground mb-1">{label}</p>
      <p className="font-semibold text-foreground">₹{payload[0]?.value?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
      {payload[1] && (
        <p className="text-muted-foreground">Vol: {(payload[1].value / 100000).toFixed(1)}L</p>
      )}
    </div>
  );
};

export default function StockChart({ basePrice = 312.4, isNegative = true }) {
  const [range, setRange] = useState('1D');
  const data = useMemo(() => generateData(range, basePrice, isNegative), [range, basePrice, isNegative]);

  const start = data[0]?.price;
  const end = data[data.length - 1]?.price;
  const isDown = end < start;
  const lineColor = isDown ? 'hsl(0, 72%, 51%)' : 'hsl(152, 58%, 39%)';

  return (
    <div className="space-y-3">
      {/* Range toggle */}
      <div className="flex items-center gap-1">
        {RANGES.map(r => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={cn(
              'px-3 py-1 text-xs font-medium rounded-full transition-all',
              range === r ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Price chart */}
      <ResponsiveContainer width="100%" height={180}>
        <ComposedChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={['dataMin - 5', 'dataMax + 5']}
            tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
            tickLine={false}
            axisLine={false}
            width={50}
            tickFormatter={v => `₹${v}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="price"
            stroke={lineColor}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: lineColor }}
          />
        </ComposedChart>
      </ResponsiveContainer>

      {/* Volume chart */}
      <ResponsiveContainer width="100%" height={60}>
        <ComposedChart data={data} margin={{ top: 0, right: 4, left: 0, bottom: 0 }}>
          <XAxis dataKey="label" hide />
          <YAxis hide />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="volume" fill="hsl(var(--muted))" radius={[2, 2, 0, 0]} />
        </ComposedChart>
      </ResponsiveContainer>
      <p className="text-xs text-muted-foreground text-center">Volume</p>
    </div>
  );
}