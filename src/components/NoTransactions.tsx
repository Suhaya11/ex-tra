import useExpenses from "./useExpenses";

const NoTransactions = () => {
  const { isLight } = useExpenses();
  return (
    <div className="min-h-89 w-full bg-transparent border h-full">
      <h1 className={isLight ? "lightEmpty" : "darkEmpty"}>No Transactions </h1>
    </div>
  );
};

export default NoTransactions;
