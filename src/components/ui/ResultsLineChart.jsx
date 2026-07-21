import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

export default function ResultsLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
            <CartesianGrid
                vertical={false}
                stroke="#e2e8f0"
            />

            <XAxis
                dataKey="semester"
                tickLine={false}
                axisLine={false}
            />

            <YAxis
                tickLine={false}
                axisLine={false}
                domain={[3, 4]}
            />

            {/* <Tooltip /> */}

            <Line
                type="natural"
                dataKey="gpa"
                stroke="#ff7a26"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 4 }}
            />
        </LineChart>
    </ResponsiveContainer>
  );
}