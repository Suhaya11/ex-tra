import { ReactElement } from "react";
import { ActionType, expense } from "./DataProvider";
import Modal from "./Modal";
import useExpenses from "./useExpenses";
import { ErrorBoundary } from "react-error-boundary";
import StatsError from "./Errors/StatsError";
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
  const {setIsLoading}= useExpenses()
  const agreeModal = () => {
    dispatch({
      type: "DELETE",
      payload: theTran,
    });
     setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
    disAgreeModal();
  };

  return (
    <ErrorBoundary FallbackComponent={StatsError}>
    <Modal
      action="Delete"
      agreeModal={agreeModal}
      disAgreeModal={disAgreeModal}
      message={message}
    /></ErrorBoundary>
  );
};

export default ComfirmDeleteTransaction;
