import Balance from "./Balance";
import Charts from "./charts/BalancesCharts";
import CustomizedLabelLineChart from "./charts/TransactionTypeCompareCharts";
import NoTransactions from "./NoTransactions";
import useExpenses from "./useExpenses";

const CartsContainer = () => {
  const { isLight, expense } = useExpenses();
  console.log(new Date());

  return !expense.initialData.length ? (
    <div className="min-h-130 border">
      <NoTransactions />
    </div>
  ) : (
    <>
      <Balance />
      <div className="flex flex-wrap justify-around flex-row">
        <h1
          className={
            isLight
              ? "text-center font-bold w-full mt-10 mb-2 text-gray-900"
              : "text-center font-bold w-full mt-10 mb-2 text-white"
          }
        >
          Balances Comparison
        </h1>{" "}
        <Charts />
        <h1
          className={
            isLight
              ? "text-center font-bold w-full mt-10 mb-2 text-gray-900"
              : "text-center font-bold w-full mt-10 mb-2 text-white"
          }
        >
          In and Out transacitons comparison
        </h1>
        <CustomizedLabelLineChart />
      </div>
    </>
  );
};

export default CartsContainer;
