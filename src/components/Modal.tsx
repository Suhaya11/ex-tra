import React from "react";
interface myProps {
  message: React.ReactElement;
  agreeModal(): void;
  disAgreeModal(): void;
  action: string;
}
const Modal = ({ message, agreeModal, disAgreeModal, action }: myProps) => {
  document.querySelector("body")?.classList.add("overflow-none");
  window.addEventListener(
    "keypress",
    (e) => {
      if (e.key === "Enter") agreeModal();
    },
    { once: true }
  );
  return (
    <div className=" modalWrapper z-20 fixed top-0 h-full w-full">
      <div className="modal ">
        <h2 className="my-2 mx-auto font-bold text-2xl text-white bg-red-600 w-fit p-2 rounded-xl">
          {action}
        </h2>
        {message}
        <p></p>
        <div className="absolute bottom-2  left-0 w-full flex justify-around ">
          <button
            onClick={() => agreeModal()}
            className="bg-red-600  hover:bg-red-700 deleteModalBtns"
          >
            YES
          </button>
          <button
            onClick={() => disAgreeModal()}
            className="bg-green-600  hover:bg-green-700 deleteModalBtns"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
