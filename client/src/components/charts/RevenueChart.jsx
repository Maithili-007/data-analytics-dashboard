import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const COLORS = {
  line: '#818cf8',
  grid: '#334155',
  text: '#94a3b8',
  tooltipBg: '#1e293b',
};

const RevenueChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-surface-500 text-sm">
        No revenue data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} />
        <XAxis dataKey="month" tick={{ fill: COLORS.text, fontSize: 12 }} />
        <YAxis tick={{ fill: COLORS.text, fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            backgroundColor: COLORS.tooltipBg,
            border: '1px solid #475569',
            borderRadius: '12px',
            color: '#f1f5f9',
            fontSize: '13px',
          }}
          formatter={(value) => [`$${value.toFixed(2)}`, 'Revenue']}
        />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke={COLORS.line}
          strokeWidth={2.5}
          dot={{ fill: COLORS.line, r: 4 }}
          activeDot={{ r: 6, fill: '#a5b4fc' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default RevenueChart;
