import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

const MiniTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded px-2 py-1 text-xs shadow-md">
      ₹{payload[0]?.value?.toFixed(2)}
    </div>
  );
};

export default function SparklineChart({ data, isPositive }) {
  const chartData = data.map((v, i) => ({ i, v }));
  const color = isPositive ? 'hsl(152, 58%, 39%)' : 'hsl(0, 72%, 51%)';
  return (
    <ResponsiveContainer width={72} height={32}>
      <LineChart data={chartData}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} dot={false} />
        <Tooltip content={<MiniTooltip />} />
      </LineChart>
    </ResponsiveContainer>
  );
}