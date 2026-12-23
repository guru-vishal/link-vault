import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ActivityChart = ({ data = [] }) => {
  const formattedData = data.map((item) => ({
    ...item,
    date: new Date(`${item.date}T00:00:00Z`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
      }
    ),
  }));

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-slate-900">
          Bookmark Activity
        </h3>
        <p className="text-sm text-slate-500">
          Number of bookmarks saved over time
        </p>
      </div>

      {data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-slate-400">
          No activity data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis
              dataKey="date"
              tick={{ fontSize: 11 }}
              minTickGap={20}
            />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="count"
              name="Bookmarks"
              stroke="#6366f1"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default ActivityChart;