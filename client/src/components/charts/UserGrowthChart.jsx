import {
  RadialBarChart,
  RadialBar,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const COLORS = ['#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff', '#3b82f6', '#60a5fa', '#93c5fd'];

const UserGrowthChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-surface-500 text-sm">
        No user growth data available
      </div>
    );
  }

  // Transform data for radial bar — each entry needs a fill color
  const chartData = data.map((item, index) => ({
    name: item.month,
    value: item.count,
    fill: COLORS[index % COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadialBarChart
        cx="50%"
        cy="50%"
        innerRadius="20%"
        outerRadius="90%"
        data={chartData}
        startAngle={180}
        endAngle={0}
      >
        <RadialBar
          minAngle={15}
          background={{ fill: '#1e293b' }}
          clockWise
          dataKey="value"
          cornerRadius={6}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1e293b',
            border: '1px solid #475569',
            borderRadius: '12px',
            color: '#f1f5f9',
            fontSize: '13px',
          }}
          formatter={(value) => [value, 'New Users']}
        />
        <Legend
          iconSize={10}
          layout="horizontal"
          verticalAlign="bottom"
          wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }}
          formatter={(value) => <span style={{ color: '#cbd5e1' }}>{value}</span>}
        />
      </RadialBarChart>
    </ResponsiveContainer>
  );
};

export default UserGrowthChart;
