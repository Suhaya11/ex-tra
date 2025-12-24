import useExpenses from "./useExpenses";

const Balance = () => {
  const { totalIncome, totalBalance, totalSpent, expense } = useExpenses();
  return (
    <div className="border-2 border-amber-300  my-4 mx-auto flex justify-between flex-row flex-wrap p-10 text-white font-bold font-sans">
      <div className="total bg-blue-800 balances">
        Balance: {totalBalance} {expense.currancy}{" "}
      </div>
      <div className="spent bg-red-600 balances">
        Spent : {totalSpent} {expense.currancy}
      </div>
      <div className="income bg-green-600 balances">
        Income: {totalIncome} {expense.currancy}
      </div>
    </div>
  );
};

export default Balance;
