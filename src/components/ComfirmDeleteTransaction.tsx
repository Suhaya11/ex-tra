import { ActionType, expense } from "./DataProvider";
type myProps = {
  dispatch: React.Dispatch<ActionType>;
  closeDeleteModal(): void;
  theTran: expense;
  theCurrency: string;
};
const ComfirmDeleteTransaction = ({
  dispatch,
  closeDeleteModal,
  theTran,
  theCurrency,
}: myProps) => {
  const DeleteFunc = () => {
    dispatch({
      type: "DELETE",
      payload: theTran,
    });
    closeDeleteModal();
  };

  document.querySelector("body")?.classList.add("overflow-none");
  window.addEventListener(
    "keypress",
    (e) => {
      if (e.key === "Enter") DeleteFunc();
    },
    { once: true }
  );

  return (
    <div className=" modalWrapper z-20 ">
      <div className="modal ">
        <h2 className="my-2 mx-auto font-bold text-2xl text-white bg-red-600 w-fit p-2 rounded-xl">
          Delete
        </h2>
        <p className="text-center p-3 font-bold mt-20">
          Do you really intended to delete history for {theTran.name}{" "}
          transaction of {theTran.amount} {theCurrency} ?
        </p>
        <p></p>
        <div className="absolute bottom-2  left-0 w-full flex justify-around ">
          <button
            onClick={() => DeleteFunc()}
            className="bg-red-600  hover:bg-red-700 deleteModalBtns"
          >
            YES
          </button>
          <button
            onClick={() => closeDeleteModal()}
            className="bg-green-600  hover:bg-green-700 deleteModalBtns"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComfirmDeleteTransaction;
