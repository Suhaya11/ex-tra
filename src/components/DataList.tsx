import ComfirmDeleteTransaction from "./ComfirmDeleteTransaction";
import EditTransaction from "./EditTransaction";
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
  return (
    <>
      <div className=" flex justify-end pr-4 mb-2">
        <select name="sort" id="sort">
          <option>by name</option>
          <option value="name">name</option>
          <option value="name">date</option>
          <option value="name">category</option>
        </select>
      </div>
      <table className="w-full">
        <thead>
          <tr className="flex bg-amber-300 justify-between p-3 w-full">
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
                    className="bg-violet-700 text-white first-letter:uppercase tranName"
                  >
                    {transaction.name}
                  </td>
                  <td className=" tranCateg ">{transaction.category}</td>
                  <td className="tranDate">
                    {transaction.date.toLocaleDateString() ===
                    new Date().toLocaleDateString()
                      ? "Today"
                      : transaction.date.toLocaleDateString()}
                  </td>
                  <td
                    className={
                      transaction.type === "in"
                        ? "bg-green-600 px-3 rounded-xl p-2 tranAmount text-white font-bold"
                        : "bg-red-600 px-3 rounded-xl p-2  tranAmount text-white fon"
                    }
                  >
                    {transaction.amount} {expense.currancy}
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
                        theCurrency={expense.currancy}
                        dispatch={dispatch}
                        closeDeleteModal={closeDeleteModal}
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
    </>
  );
};

export default DataList;
