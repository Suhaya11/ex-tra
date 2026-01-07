import Balance, { summarizeMoney } from "./Balance";
import ComfirmDeleteTransaction from "./ComfirmDeleteTransaction";
import EditTransaction from "./EditTransaction";
import NoTransactions from "./NoTransactions";
import useExpenses from "./useExpenses";
import { ErrorBoundary } from "react-error-boundary";
import StatsError from "./Errors/StatsError";
import Sort from "./Sort";
import React from "react";
const DataList = () => {
  const {
    expense,
    dispatch,
    isOptionOpen,
    setIsOptionOpen,
    isComfirmDeleteOpen,
    setIsComfirmDeleteOpen,
    isEditing,
    setIsLoading,
    setIsEditing,
   
  } = useExpenses();
  console.log(expense);
 React.useEffect(() => {
    setIsLoading(true)
              setTimeout(() => {
         setIsLoading(false)
       }, 2000);
 },[])
  const determineDateToShow = (date: Date | null | undefined): string => {
    if (!date) return "";
    const now = new Date();
    const isToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const isYesterday = new Date(isToday);
    isYesterday.setDate(isYesterday.getDate() - 1);

    const dateMidnight = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
    if (dateMidnight.getTime() === isYesterday.getTime()) return "Yesterday";
    else if (dateMidnight.getTime() === isToday.getTime()) {
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const ampm = hours <= 12 ? "AM" : "PM";
      const displayHour = hours % 12 || 12;
      return `${displayHour}:${minutes} ${ampm}`;
    } else return date?.toLocaleDateString();
  };
  //   console.log(expense, dispatch, totalIncome, totalSpent);
  const toggleOption = (id: string | number) => {
    setIsOptionOpen(isOptionOpen === id ? null : id);
  };
  window.addEventListener("scroll", () => setIsOptionOpen(null));
  const openDeleteModal = (id: string | number) => {
    setIsComfirmDeleteOpen(id);
    setIsOptionOpen(null);
    document.querySelector("body")?.classList.add("overflow-hidden");
  };

  const closeDeleteModal = () => {
    setIsComfirmDeleteOpen(null);
    document.querySelector("body")?.classList.remove("overflow-hidden");
    window.removeEventListener("keypress", (e) => console.log(e));
  };
  const ToggleEdititgMode = (id: string | number) => {
    setIsEditing(isEditing === id ? null : id);
    setIsOptionOpen(null);
  };
  

  //   document.querySelector("body")?.classList.remove("overflow-none");
  return !expense.initialData.length ? (
    <>
     <ErrorBoundary FallbackComponent={StatsError}><Balance /></ErrorBoundary> 
      <NoTransactions />
    </>
  ) : (
    <><ErrorBoundary FallbackComponent={StatsError}>
      <Balance /></ErrorBoundary>
      <div className="flex min-[333px]:justify-center flex-row flex-wrap   max-[333px]:overflow-x-scroll mx-auto my-0" >
        <ErrorBoundary FallbackComponent={StatsError}><Sort/></ErrorBoundary>
        <table className="  min-w-fit max-sm:mx-2  md:w-9/12 min-[333px]:justify-around min-h-68">
          <thead className='w-11/12 '>
            <tr
              className={
                expense.screenMode === "light"
                  ? "flex bg-amber-300 justify-between p-3 w-full "
                  : "flex bg-amber-900 justify-around  font-red-700 p-2 mx-auto  text-gray-200 "
              }
            >
              <th className=" tranName">Name</th>
              <th className=" tranCateg ">Category</th>
              <th className="tranDate">Date</th>
              <th className="tranAmount">Amount</th>
             
            </tr>
          </thead>
          {expense?.initialData?.map((transaction) => {
            const isTheOptionOpen: boolean = isOptionOpen === transaction.id;
            const isTheDeleteModalOpen: boolean =
              isComfirmDeleteOpen === transaction.id;
            const editingThis: boolean = isEditing === transaction.id;

            return (
              <>
                <tbody key={transaction?.id} className="relative">
                  <tr
                    className="flex min-[333px]:justify-between m-2  min-[333px]:p-2 text-sm"
                    vocab="individual expense"
                  >
                    <td
                      
                      className={
                        expense.screenMode === "light"
                          ? "bg-violet-700 text-white first-letter:uppercase tranName "
                          : " bg-violet-950 text-white first-letter:uppercase tranName "
                      }
                    >
                      {transaction.name}
                    </td>
                    <td
                      className={
                        expense.screenMode === "light"
                          ? " tranCateg "
                          : "tranCateg text-white"
                      }
                    >
                      {transaction.category}
                    </td>
                    <td
                      className={
                        expense.screenMode === "light"
                          ? " tranDate "
                          : "tranDate text-white"
                      }
                    >
                      {
                        /* {new Date(transaction.date).toLocaleDateString() ===
                      new Date().toLocaleDateString()
                        ? "Today"
                        : new Date(transaction.date).toLocaleDateString()} */

                        determineDateToShow(new Date(transaction.date))
                      }
                    </td>
                    <td className={expense.screenMode === 'light'?" tranAmount flex":'tranAmount flex'}>
                    <span
                      className={
                        expense.screenMode === "light"
                          ? transaction.type === "in"
                            ? "bg-green-600  rounded-xl p-2 tranAmount text-white font-bold"
                            : "bg-red-600  rounded-xl p-2  tranAmount text-white font-bold"
                          : transaction.type === "in"
                          ? "bg-green-900 px-3 rounded-xl p-2 tranAmount  text-gray-200 font-bold"
                          : "bg-red-900 px-3 rounded-xl p-2  tranAmount  text-gray-200 font-bold"
                      }
                    >
                      {summarizeMoney(transaction.amount)} {expense.currancy}
</span>
                      <span className="text-lg font-bold"  onClick={() => toggleOption(transaction.id)}>&#8942;</span>
                    </td>
                    
                  </tr>
                  {isTheOptionOpen && (
                    <tr className="absolute right-14 top-2 flex flex-wrap rounded bg-white text-black font-bold p-1 z-10">
                      <td
                        className="w-full hover:bg-gray-400 p-2"
                        onClick={() => openDeleteModal(transaction.id)}
                      >
                        Delete
                      </td>
                      <td
                        className="w-full hover:bg-gray-400 p-2"
                        onClick={() => ToggleEdititgMode(transaction.id)}
                      >
                        Edit
                      </td>
                    </tr>
                  )}
                  <tr>
                    {editingThis && (
                      <td>
                        <ErrorBoundary FallbackComponent={StatsError}>
                        <EditTransaction
                          toggleEditing={ToggleEdititgMode}
                          transaction={transaction}
                        /></ErrorBoundary>
                      </td>
                    )}
                    <td>
                      {isTheDeleteModalOpen && (
                     <ErrorBoundary FallbackComponent={StatsError}>  <ComfirmDeleteTransaction
                          message={
                            <p className="text-center p-3 font-bold mt-20">
                              Do you really intended to delete history for{" "}
                              {transaction.name} transaction of{" "}
                              {summarizeMoney(transaction.amount)}{" "}
                              {expense.currancy} ?
                            </p>
                          }
                          dispatch={dispatch}
                          disAgreeModal={closeDeleteModal}
                          theTran={transaction}
                        /></ErrorBoundary> 
                      )}
                    </td>
                  </tr>
                </tbody>
              </>
            );
          })}
        </table>
      </div>
    </>
  );
};

export default DataList;
