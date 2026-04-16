/**
 * ChartRenderer — Auto-selects a Recharts chart based on chart.type.
 *
 * @param {object} chart - Chart config from project.charts in projects.js
 *   { type, title, nameKey, dataKey, color, data }
 *
 * ⭐ TO ADD A NEW CHART TYPE:
 *   1. Add a new case in the switch statement below
 *   2. Import the Recharts component at the top
 *   3. Use chart.data, chart.nameKey, chart.dataKey, chart.color
 *   4. Add the new type string to the comment in projects.js
 */
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import FadeInUp from "../animations/FadeInUp";

const PIE_COLORS = ["#000080", "#56642b", "#3239a3", "#bfc2ff", "#d6e7a1", "#464653"];

const tickStyle = {
  fontFamily: '"DM Mono", monospace',
  fontSize: 11,
  fill: "var(--on-surface-variant)",
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded border-2 border-dashed px-3 py-2 text-xs font-mono"
      style={{
        backgroundColor: "var(--surface-container)",
        borderColor: "var(--outline-variant)",
        color: "var(--on-surface)",
      }}
    >
      <p className="font-semibold mb-1">{label ?? payload[0]?.name}</p>
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color }}>
          {entry.dataKey ?? entry.name}: {typeof entry.value === "number" ? entry.value.toLocaleString() : entry.value}
        </p>
      ))}
    </div>
  );
}

function renderChart(chart) {
  const { type, data, nameKey, dataKey, color } = chart;

  const grid = (
    <CartesianGrid
      strokeDasharray="3 3"
      stroke="var(--outline-variant)"
      opacity={0.5}
    />
  );
  const xAxis = <XAxis dataKey={nameKey} tick={tickStyle} />;
  const yAxis = <YAxis tick={tickStyle} />;
  const tooltip = <Tooltip content={<CustomTooltip />} />;

  switch (type) {
    case "LineChart":
      return (
        <LineChart data={data}>
          {grid}
          {xAxis}
          {yAxis}
          {tooltip}
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            dot={{ r: 4, fill: color }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      );

    case "BarChart":
      return (
        <BarChart data={data}>
          {grid}
          {xAxis}
          {yAxis}
          {tooltip}
          <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
        </BarChart>
      );

    case "AreaChart":
      return (
        <AreaChart data={data}>
          {grid}
          {xAxis}
          {yAxis}
          {tooltip}
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            fill={color}
            fillOpacity={0.15}
            strokeWidth={2}
          />
        </AreaChart>
      );

    case "PieChart":
      return (
        <PieChart>
          {tooltip}
          <Legend
            formatter={(value) => (
              <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 11, color: "var(--on-surface-variant)" }}>
                {value}
              </span>
            )}
          />
          <Pie
            data={data}
            dataKey={dataKey}
            nameKey={nameKey}
            cx="50%"
            cy="50%"
            outerRadius={90}
            strokeWidth={2}
            stroke="var(--background)"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      );

    // ⭐ ADD NEW CHART TYPES HERE — add a new case and return the Recharts component
    default:
      return (
        <div className="flex items-center justify-center h-full text-on-surface-variant font-mono text-sm">
          Unknown chart type: {type}
        </div>
      );
  }
}

export default function ChartRenderer({ chart, index = 0 }) {
  return (
    <FadeInUp delay={index * 0.1}>
      <div className="rounded-lg border-2 border-dashed border-outline-variant bg-surface-low p-4 corner-stitch">
        <p className="section-label mb-3">{chart.title}</p>
        <ResponsiveContainer width="100%" height={280}>
          {renderChart(chart)}
        </ResponsiveContainer>
      </div>
    </FadeInUp>
  );
}
