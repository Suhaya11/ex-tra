import React from "react";
import useExpenses from "./useExpenses";
import { LineChart, Line } from "recharts";

const LineCharts = () => {
  const { totalBalance, totalIncome, totalSpent } = useExpenses();

  const theData = [
    { name: "Total Balance", value: totalBalance },
    { name: "total Income", value: totalIncome },
    { name: "Total Spent", value: totalSpent },
  ];
  return (
    <div>
      <LineChart data={theData}>
        <Line key={"name"} dataKey={"value"} fill="#3aaa"></Line>
      </LineChart>
    </div>
  );
};

export default LineCharts;
