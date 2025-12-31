import Balance, { summarizeMoney } from "./Balance";
import ComfirmDeleteTransaction from "./ComfirmDeleteTransaction";
import EditTransaction from "./EditTransaction";
import NoTransactions from "./NoTransactions";
import useExpenses from "./useExpenses";

const DataList = () => {
  const {
    expense,
    dispatch,
    isOptionOpen,
    setIsOptionOpen,
    isComfirmDeleteOpen,
    setIsComfirmDeleteOpen,
    isEditing,
    setIsEditing,
  } = useExpenses();
  console.log(expense);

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
      <Balance />
      <NoTransactions />
    </>
  ) : (
    <>
      <Balance />
      <div className="flex justify-center flex-row flex-wrap">
        <div className=" flex justify-end pr-4 mb-2 w-full text-right">
          <select
            name="sort"
            id="sort"
            onChange={(e) =>
              dispatch({
                type: e.target.value as
                  | "ADD"
                  | "EDIT"
                  | "DELETE"
                  | "RESET"
                  | "BY_NAME"
                  | "BY_DATE"
                  | "BY_CATEGORY"
                  | "BY_AMOUNT",
              })
            }
          >
            <option>by name</option>
            <option value="BY_NAME">name</option>
            <option value="BY_DATE">date</option>
            <option value="BY_CATEGORY">category</option>
            <option value="BY_AMOUNT">Amount</option>
          </select>
        </div>
        <table className="w-full  md:w-9/12 justify-center self-center border-2 ">
          <thead>
            <tr
              className={
                expense.screenMode === "light"
                  ? "flex bg-amber-300 justify-between p-3 w-full"
                  : "flex bg-amber-900 justify-between p-3 w-full  text-gray-200"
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
                    className="flex justify-between m-2  p-2 text-sm"
                    vocab="individual expense"
                  >
                    <td
                      onDoubleClick={() => toggleOption(transaction.id)}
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
                    <td
                      className={
                        expense.screenMode === "light"
                          ? transaction.type === "in"
                            ? "bg-green-600 px-3 rounded-xl p-2 tranAmount text-white font-bold"
                            : "bg-red-600 px-3 rounded-xl p-2  tranAmount text-white font-bold"
                          : transaction.type === "in"
                          ? "bg-green-900 px-3 rounded-xl p-2 tranAmount  text-gray-200 font-bold"
                          : "bg-red-900 px-3 rounded-xl p-2  tranAmount  text-gray-200 font-bold"
                      }
                    >
                      {summarizeMoney(transaction.amount)} {expense.currancy}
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
                        <EditTransaction
                          toggleEditing={ToggleEdititgMode}
                          transaction={transaction}
                        />
                      </td>
                    )}
                    <td>
                      {isTheDeleteModalOpen && (
                        <ComfirmDeleteTransaction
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
                        />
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
