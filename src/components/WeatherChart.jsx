import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function WeatherChart({ forecast }) {
  const data = forecast.map((item) => ({
    day: new Date(
      item.dt_txt
    ).toLocaleDateString("en-US", {
      weekday: "short",
    }),
    temp: Math.round(item.main.temp),
  }));

  return (
    <>
      <h2>📈 Temperature Trend</h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <LineChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="temp"
            stroke="#ff7300"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
}

export default WeatherChart;