import { ReactElement } from "react";
import { ActionType, expense } from "./DataProvider";
import Modal from "./Modal";
type myProps = {
  dispatch: React.Dispatch<ActionType>;
  disAgreeModal(): void;
  theTran: expense;

  message: ReactElement;
};
const ComfirmDeleteTransaction = ({
  dispatch,
  disAgreeModal,
  theTran,

  message,
}: myProps) => {
  const agreeModal = () => {
    dispatch({
      type: "DELETE",
      payload: theTran,
    });
    disAgreeModal();
  };

  return (
    <Modal
      action="Delete"
      agreeModal={agreeModal}
      disAgreeModal={disAgreeModal}
      message={message}
    />
  );
};

export default ComfirmDeleteTransaction;
