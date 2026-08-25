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
        <LineChart 
            key={data?.length} 
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
            <CartesianGrid strokeDasharray="5 5" />

            <XAxis
                dataKey="semester"
                type="category"
                interval={0}
                allowDuplicatedCategory={false}
                padding={{ left: data?.length === 1 ? 150 : 20, right: data?.length === 1 ? 150 : 20 }}
                tickLine={true}
                axisLine={true}
                stroke="#e2e8f0"
                strokeWidth={2}
            />

            <YAxis
                tickLine={true}
                axisLine={true}
                stroke="#e2e8f0"
                strokeWidth={2}
                domain={[0, 4]}
            />

            <Line
                type="monotone"
                dataKey="gpa"
                name="gpa"
                stroke="#ff7a26"
                strokeWidth={2}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
            />
        </LineChart>
    </ResponsiveContainer>
  );
}