import useExpenses from "../useExpenses";
import { Bar, BarChart, Tooltip } from "recharts";
const BarCharts = () => {
  const { totalBalance, totalIncome, totalSpent } = useExpenses();

  const theData = [
    { name: "Total Balance", value: totalBalance },
    { name: "total Income", value: totalIncome },
    { name: "Total Spent", value: totalSpent },
  ];
  return (
    <div>
      <BarChart width={300} height={600} data={theData}>
        <Bar dataKey={"value"} key={"name"} fill="#b2c" label />
        <Tooltip />
      </BarChart>
    </div>
  );
};

export default BarCharts;
