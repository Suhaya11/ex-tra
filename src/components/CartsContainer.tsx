import { useEffect } from "react";
import Balance from "./Balance";
import Charts from "./charts/BalancesCharts";
import CustomizedLabelLineChart from "./charts/TransactionTypeCompareCharts";
import NoTransactions from "./NoTransactions";
import useExpenses from "./useExpenses";
import { ErrorBoundary } from "react-error-boundary";
import StatsError from "./Errors/StatsError";

const CartsContainer = () => {
  const { isLight, expense,setIsLoading } = useExpenses();
  console.log(new Date());

  useEffect(() => {
     setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
  },[])
  return !expense.initialData.length ? (
    <div className="min-h-130 border">
      <NoTransactions />
    </div>
  ) : (
    <><ErrorBoundary FallbackComponent={StatsError}>
      <Balance /></ErrorBoundary>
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
          <ErrorBoundary FallbackComponent={StatsError}>
        <Charts /></ErrorBoundary>
        <h1
          className={
            isLight
              ? "text-center font-bold w-full mt-10 mb-2 text-gray-900"
              : "text-center font-bold w-full mt-10 mb-2 text-white"
          }
        >
          In and Out transacitons comparison
          </h1>
          <ErrorBoundary FallbackComponent={StatsError}>
        <CustomizedLabelLineChart /></ErrorBoundary>
      </div>
    </>
  );
};

export default CartsContainer;
