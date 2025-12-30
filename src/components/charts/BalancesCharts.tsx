import { useState, useEffect } from "react";
import {
  Pie,
  PieChart,
  Sector,
  PieSectorDataItem,
  Tooltip,
  TooltipIndex,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { RechartsDevtools } from "@recharts/devtools";
import useExpenses from "../useExpenses";
// import CustomizedLabelLineChart from "./TransactionTypeCompareCharts";
// import CustomShapeBarChart from "./IncomeTransOverTime";

// #region Responsive Hook
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) setMatches(media.matches);
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);

  return matches;
}
// #endregion

const RenderActiveShape = (props: PieSectorDataItem) => {
  const {
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    payload,
    percent,
    value,
  } = props;

  const RADIAN = Math.PI / 180;
  const sin = Math.sin(-RADIAN * (midAngle ?? 1));
  const cos = Math.cos(-RADIAN * (midAngle ?? 1));

  // Logic to pull values safely
  const centerX = cx ?? 0;
  const centerY = cy ?? 0;
  const radius = outerRadius ?? 0;

  // Reduced offsets for cleaner visual
  const sx = centerX + (radius + 10) * cos;
  const sy = centerY + (radius + 10) * sin;
  const mx = centerX + (radius + 25) * cos;
  const my = centerY + (radius + 25) * sin;
  const ex = mx + (cos >= 0 ? 1 : -1) * 15;
  const ey = my;
  const textAnchor = cos >= 0 ? "start" : "end";

  return (
    <g>
      <text
        x={centerX}
        y={centerY}
        dy={8}
        textAnchor="middle"
        fill={fill}
        fontSize={14}
        fontWeight="bold"
      >
        {payload.name}
      </text>
      <Sector
        cx={centerX}
        cy={centerY}
        innerRadius={innerRadius}
        outerRadius={radius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={centerX}
        cy={centerY}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={radius + 6}
        outerRadius={radius + 10}
        fill={fill}
      />
      <path
        d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
        stroke={fill}
        fill="none"
      />
      <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
      <text
        x={ex + (cos >= 0 ? 1 : -1) * 12}
        y={ey}
        textAnchor={textAnchor}
        fill="#333"
        fontSize={12}
      >
        {`Amount: ${value}`}
      </text>
      <text
        x={ex + (cos >= 0 ? 1 : -1) * 12}
        y={ey}
        dy={18}
        textAnchor={textAnchor}
        fill="#999"
        fontSize={11}
      >
        {`(${((percent ?? 0) * 100).toFixed(2)}%)`}
      </text>
    </g>
  );
};

export default function CustomActiveShapePieChart({
  isAnimationActive = true,
  defaultIndex = undefined,
}: {
  isAnimationActive?: boolean;
  defaultIndex?: TooltipIndex;
}) {
  const { totalBalance, totalIncome, totalSpent } = useExpenses();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const data = [
    { name: "Balance", value: totalBalance, fill: "#155dfc" },
    { name: "Income", value: totalIncome, fill: "#00a63e" },
    { name: "Spent", value: totalSpent, fill: "#e7000b" },
  ];

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "row",
      }}
      className="flex-wrap"
    >
      {/* Container for Pie Chart */}
      <div
        className="w-full p-0"
        style={{
          height: isMobile ? 300 : 450,
        }}
      >
        <ResponsiveContainer
          width="100%"
          height="100%"
          minHeight={"10%"}
          minWidth={"10%"}
        >
          <PieChart
            margin={{
              top: 20,
              right: isMobile ? 30 : 100,
              bottom: 20,
              left: isMobile ? 30 : 100,
            }}
          >
            <Pie
              activeShape={RenderActiveShape}
              data={data}
              cx="50%"
              cy="50%"
              // Responsive radius
              innerRadius={isMobile ? "45%" : "60%"}
              outerRadius={isMobile ? "65%" : "80%"}
              fill="#8884d8"
              dataKey="value"
              isAnimationActive={isAnimationActive}
            />
            <Tooltip content={() => null} defaultIndex={defaultIndex} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Other Charts wrapped in their own responsive containers */}
      {/* <div
        className={"w-5/12 inline-block"}
        style={{ width: "100%", height: 350 }}
      >
        <CustomizedLabelLineChart />
      </div>

      <div className={"w-5/12"} style={{ height: 350 }}>
        <CustomShapeBarChart />
      </div> */}

      <RechartsDevtools />
    </div>
  );
}
