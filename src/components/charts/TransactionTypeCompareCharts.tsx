import {
  LineChart,
  Line,
  CartesianGrid,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LabelProps,
} from "recharts";
import { RechartsDevtools } from "@recharts/devtools";
import useExpenses from "../useExpenses";

// #region Sample data
// const data = [
//   {
//     name: "Page A",
//     in: 4000,
//     out: 2400,
//     amt: 2400,
//   },
//   {
//     name: "Page B",
//     in: 3000,
//     out: 1398,
//     amt: 2210,
//   },
//   {
//     name: "Page C",
//     in: 2000,
//     out: 9800,
//     amt: 2290,
//   },
//   {
//     name: "Page D",
//     in: 2780,
//     out: 3908,
//     amt: 2000,
//   },
//   {
//     name: "Page E",
//     in: 1890,
//     out: 4800,
//     amt: 2181,
//   },
//   {
//     name: "Page F",
//     in: 2390,
//     out: 3800,
//     amt: 2500,
//   },
//   {
//     name: "Page G",
//     in: 3490,
//     out: 430,
//     amt: 2100,
//   },
// ];

// #endregion
const CustomizedLabel = ({ x, y, stroke, value }: LabelProps) => {
  return (
    <text x={x} y={y} dy={-4} fill={stroke} fontSize={10} textAnchor="middle">
      {value}
    </text>
  );
};

// const CustomizedAxisTick = ({ x, y, payload }: any) => {
//   return (
//     <g transform={`translate(${x},${y})`}>
//       <text
//         x={0}
//         y={0}
//         dy={16}
//         textAnchor="end"
//         fill="#666"
//         transform="rotate(-35)"
//       >
//         {payload.value}
//       </text>
//     </g>
//   );
// };

const CustomizedLabelLineChart = () => {
  const { expense } = useExpenses();
  // const emptyArrayIn = [];
  // const emptyArrayOut = [];
  // expense.initialData.map((trans) => {
  //   if (trans.type === "in") emptyArrayIn.push(trans);
  // });
  // expense.initialData.map((trans) => {
  //   if (trans.type === "out") emptyArrayOut.push(trans);
  // });
  // const mydata: { name: string; in: number; out: number }[] = [];
  // const dataCreator = () => {
  //   expense.initialData.map((entry) => {
  //     let tempIn = {};
  //     let tempOut = {};
  //     if (entry.type === "in") tempIn === entry;
  //     const current = {
  //       name: entry.date.toLocaleDateString().slice(-4),
  //     };
  //   });
  // };
  // dataCreator();

  const monthlyDataByYear = expense.initialData.reduce((acc, item) => {
    const date = new Date(item.date);
    const year = date.getFullYear().toString();
    const monthIndex = date.getMonth(); // 0-11

    if (!acc[year]) {
      // Initialize 12 months for the year
      acc[year] = Array.from({ length: 12 }, (_, i) => ({
        month: new Date(0, i).toLocaleString("default", { month: "short" }),
        in: 0,
        out: 0,
      }));
    }

    if (item.type === "in") acc[year][monthIndex].in += item.amount;
    else acc[year][monthIndex].out += item.amount;

    return acc;
  }, {} as Record<string, { month: string; in: number; out: number }[]>);

  const CustomTooltip = ({ active, label }: any) => {
    if (active && label) {
      const yearData = monthlyDataByYear[label] || [];

      return (
        <div
          style={{
            // border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "8px",

            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          }}
          className={expense.screenMode === "light" ? "bg-white" : "bg-white"}
        >
          <h4 style={{ margin: "0 0 10px" }}>Monthly Stats for {label}</h4>

          {/* The Mini Chart inside the Tooltip */}
          <div style={{ width: "80%", height: "150px" }}>
            <BarChart data={yearData} width={200} height={150}>
              <XAxis dataKey="month" fontSize={10} interval={0} />
              <YAxis hide />
              <Tooltip />
              <Bar dataKey="in" fill="#00a63e" name="In" />
              <Bar dataKey="out" fill="#9f0712" name="Out" />
            </BarChart>
          </div>
        </div>
      );
    }
    return null;
  };

  const theData = Object.values(
    expense.initialData.reduce((acc, item) => {
      const year = new Date(item.date).toLocaleDateString().slice(-4);
      if (!acc[year]) {
        acc[year] = {
          name: year,
          in: 0,
          out: 0,
          total: 0,
        };
      }
      if (item.type === "in") acc[year].in += item.amount;
      else acc[year].out += item.amount;

      acc[year].total += item.amount;
      return acc;
    }, {} as Record<string, { name: string; in: number; out: number; total: number }>)
  ).sort((a, b) => Number(a) - Number(b));
  console.log(theData);

  return (
    <>
      <LineChart
        style={{
          width: "100%",
          maxWidth: "700px",
          maxHeight: "70vh",
          aspectRatio: 1.618,
        }}
        responsive
        data={theData}
        margin={{
          top: 20,
          right: 0,
          left: 0,
          bottom: 10,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" height={60} />
        <YAxis width="auto" />
        <Tooltip content={<CustomTooltip />} />

        <Legend />
        <Line
          type="monotone"
          dataKey="out"
          stroke="#9f0712"
          label={CustomizedLabel}
        />
        <Line type="monotone" dataKey="in" stroke="#00a63e" />
        <RechartsDevtools />
      </LineChart>
    </>
  );
};

export default CustomizedLabelLineChart;
