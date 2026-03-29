import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

export default function MiniStockChart({ data, color }) {
  const chartData = data.map((val, i) => ({ idx: i, price: val }));
  const strokeColor = color || 'hsl(0, 72%, 51%)';
  
  return (
    <div className="w-full h-24">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide />
          <Line
            type="monotone"
            dataKey="price"
            stroke={strokeColor}
            strokeWidth={2}
            dot={false}
            animationDuration={1200}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}