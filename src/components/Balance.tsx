import useExpenses from "./useExpenses";

export const summarizeMoney = (pram: number): string => {
  if (pram <= 999999 && pram > 99999) return `${(pram / 1000).toFixed()} K`;
  else if (pram >= 1000000 && pram < 1000000 * 1000)
    return `${(pram / 1000000).toFixed()} M`;
  else if (pram < 100000) return pram.toString();
  else return `${(pram / 1000000000).toFixed()} B`;
};
const Balance = () => {
  const { totalIncome, totalBalance, totalSpent, expense } = useExpenses();

  return (
    <div className="border-b my-4 mx-auto flex justify-between flex-row flex-wrap p-10 text-white font-bold font-sans gap-2">
      <div
        className={
          expense.screenMode === "light"
            ? "total bg-blue-600 balances"
            : "total bg-blue-900 balances"
        }
      >
        Balance: {summarizeMoney(totalBalance)} {expense.currancy}{" "}
      </div>
      <div
        className={
          expense.screenMode === "light"
            ? "spent bg-red-600 balances"
            : "spent bg-red-800 balances"
        }
      >
        Spent : {summarizeMoney(totalSpent)} {expense.currancy}
      </div>
      <div
        className={
          expense.screenMode === "light"
            ? "income bg-green-600 balances"
            : "income bg-green-800 balances"
        }
      >
        Income: {summarizeMoney(totalIncome)} {expense.currancy}
      </div>
    </div>
  );
};

export default Balance;
