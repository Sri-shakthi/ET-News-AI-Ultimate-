import { useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, ReferenceLine
} from 'recharts';
import ETHeader from '../components/ETHeader';
import { PORTFOLIO } from '../lib/demoData';
import { cn } from '@/lib/utils';

const ALLOC_COLORS = ['hsl(22,85%,52%)', 'hsl(152,58%,39%)', 'hsl(197,37%,50%)', 'hsl(280,65%,60%)'];

const allocation = PORTFOLIO.holdings.map((h, i) => ({
  name: h.name,
  ticker: h.ticker,
  value: h.currentPrice * h.shares,
  color: ALLOC_COLORS[i],
  sector: h.sector,
}));
const totalValue = allocation.reduce((s, a) => s + a.value, 0);

// Historical ROI data (months)
const ROI_DATA = [
  { month: 'Apr', portfolio: 0, nifty: 0 },
  { month: 'May', portfolio: 4.2, nifty: 3.1 },
  { month: 'Jun', portfolio: 2.8, nifty: 5.4 },
  { month: 'Jul', portfolio: 8.1, nifty: 7.2 },
  { month: 'Aug', portfolio: 6.4, nifty: 8.0 },
  { month: 'Sep', portfolio: 11.2, nifty: 9.5 },
  { month: 'Oct', portfolio: 9.8, nifty: 11.1 },
  { month: 'Nov', portfolio: 15.4, nifty: 12.3 },
  { month: 'Dec', portfolio: 13.1, nifty: 10.8 },
  { month: 'Jan', portfolio: 18.7, nifty: 13.6 },
  { month: 'Feb', portfolio: 16.2, nifty: 15.0 },
  { month: 'Mar', portfolio: 14.8, nifty: 16.2 },
];

const ABS_DATA = ROI_DATA.map(d => ({
  ...d,
  portfolio: parseFloat(((d.portfolio / 100) * totalValue).toFixed(0)),
  nifty: parseFloat(((d.nifty / 100) * totalValue).toFixed(0)),
}));

const CustomPieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, name, value }) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const pct = ((value / totalValue) * 100).toFixed(1);
  return pct > 5 ? null : null; // handled by tooltip
};

const PieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-xs">
      <p className="font-semibold mb-1">{d.name}</p>
      <p>₹{d.value.toLocaleString('en-IN')}</p>
      <p className="text-muted-foreground">{((d.value / totalValue) * 100).toFixed(1)}% of portfolio</p>
    </div>
  );
};

const LineTooltip = ({ active, payload, label, mode }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-xs space-y-1">
      <p className="font-semibold">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {mode === 'pct' ? `${p.value}%` : `₹${p.value.toLocaleString('en-IN')}`}
        </p>
      ))}
    </div>
  );
};

export default function PortfolioAnalytics() {
  const [returnMode, setReturnMode] = useState('pct');
  const [activeSlice, setActiveSlice] = useState(null);

  const chartData = returnMode === 'pct' ? ROI_DATA : ABS_DATA;
  const yFormatter = v => returnMode === 'pct' ? `${v}%` : `₹${(v / 1000).toFixed(0)}k`;

  const totalPnl = PORTFOLIO.holdings.reduce((s, h) => s + h.pnl, 0);
  const totalPnlPct = ((totalPnl / (totalValue - totalPnl)) * 100).toFixed(2);

  return (
    <div className="min-h-screen bg-background">
      <ETHeader showBack backTo="/" backLabel="Back to My ET" />
      <main className="max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-7xl mx-auto px-4 py-6 space-y-8">
        <div>
          <h1 className="text-2xl font-display font-semibold">Portfolio Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Asset allocation, ROI, and benchmark comparison for your holdings.</p>
        </div>

        {/* Summary metrics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Portfolio value</p>
            <p className="text-lg font-display font-semibold">₹{totalValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
            <p className={cn('text-xs font-medium', PORTFOLIO.todayChange >= 0 ? 'text-success' : 'text-destructive')}>
              {PORTFOLIO.todayChange >= 0 ? '▲' : '▼'} ₹{Math.abs(PORTFOLIO.todayChange).toLocaleString('en-IN')} today
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">Total P&L</p>
            <p className={cn('text-lg font-display font-semibold', totalPnl >= 0 ? 'text-success' : 'text-destructive')}>
              {totalPnl >= 0 ? '+' : ''}₹{totalPnl.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </p>
            <p className={cn('text-xs font-medium', totalPnl >= 0 ? 'text-success' : 'text-destructive')}>{totalPnlPct}%</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="text-xs text-muted-foreground mb-1">vs NIFTY 50</p>
            <p className="text-lg font-display font-semibold text-destructive">−1.4%</p>
            <p className="text-xs text-muted-foreground">underperforming</p>
          </div>
        </div>

        {/* Asset allocation donut */}
        <div className="bg-card border border-border rounded-xl p-4 space-y-4">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Asset Allocation</p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-52 h-52 flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocation}
                    cx="50%" cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    dataKey="value"
                    labelLine={false}
                    label={CustomPieLabel}
                    onMouseEnter={(_, i) => setActiveSlice(i)}
                    onMouseLeave={() => setActiveSlice(null)}
                    strokeWidth={2}
                    stroke="hsl(var(--background))"
                  >
                    {allocation.map((entry, i) => (
                      <Cell
                        key={entry.ticker}
                        fill={entry.color}
                        opacity={activeSlice === null || activeSlice === i ? 1 : 0.5}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="text-xs text-muted-foreground">Total</p>
                <p className="text-base font-display font-semibold">₹{(totalValue / 1000).toFixed(1)}k</p>
              </div>
            </div>
            <div className="flex-1 space-y-2 w-full">
              {allocation.map((a, i) => (
                <div key={a.ticker} className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: a.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <p className="text-sm font-medium truncate">{a.name}</p>
                      <p className="text-sm font-semibold ml-2">{((a.value / totalValue) * 100).toFixed(1)}%</p>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${(a.value / totalValue) * 100}%`, background: a.color }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ROI vs NIFTY */}
        <div className="bg-card border border-border rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">ROI vs NIFTY 50 Benchmark</p>
            <div className="flex items-center gap-1 bg-muted rounded-full p-0.5">
              <button
                onClick={() => setReturnMode('pct')}
                className={cn('px-3 py-1 text-xs rounded-full transition-all', returnMode === 'pct' ? 'bg-card shadow text-foreground' : 'text-muted-foreground')}
              >% Returns</button>
              <button
                onClick={() => setReturnMode('abs')}
                className={cn('px-3 py-1 text-xs rounded-full transition-all', returnMode === 'abs' ? 'bg-card shadow text-foreground' : 'text-muted-foreground')}
              >₹ Absolute</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} tickLine={false} axisLine={false} width={45} tickFormatter={yFormatter} />
              <Tooltip content={<LineTooltip mode={returnMode} />} />
              <ReferenceLine y={0} stroke="hsl(var(--border))" />
              <Line type="monotone" dataKey="portfolio" name="My Portfolio" stroke="hsl(22,85%,52%)" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="nifty" name="NIFTY 50" stroke="hsl(var(--muted-foreground))" strokeWidth={2} dot={false} strokeDasharray="5 3" activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-6">
            <div className="flex items-center gap-2 text-xs">
              <span className="w-6 h-0.5 rounded-full bg-primary inline-block" />
              <span className="text-muted-foreground">My Portfolio</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-6 h-0.5 rounded-full bg-muted-foreground inline-block" style={{ borderTop: '2px dashed' }} />
              <span className="text-muted-foreground">NIFTY 50</span>
            </div>
          </div>
        </div>

        {/* Holdings breakdown */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Holdings Breakdown</p>
          </div>
          <div className="divide-y divide-border">
            {PORTFOLIO.holdings.map((h, i) => (
              <div key={h.ticker} className="flex items-center gap-3 px-4 py-3">
                <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: ALLOC_COLORS[i] }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold">{h.name}</p>
                  <p className="text-xs text-muted-foreground">{h.shares} shares · avg ₹{h.avgPrice}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">₹{h.currentPrice}</p>
                  <p className={cn('text-xs font-medium', h.dayChange >= 0 ? 'text-success' : 'text-destructive')}>
                    {h.dayChange >= 0 ? '▲' : '▼'} {Math.abs(h.dayChange)}%
                  </p>
                </div>
                <div className="text-right w-16">
                  <p className={cn('text-sm font-semibold', h.pnl >= 0 ? 'text-success' : 'text-destructive')}>
                    {h.pnl >= 0 ? '+' : ''}₹{h.pnl}
                  </p>
                  <p className="text-xs text-muted-foreground">P&L</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
