import React, { useState } from "react";
import Categories from "./FormComponents/Cateqories";
import Name from "./FormComponents/Name";
import TransactionType from "./FormComponents/TransactionType";
import Amount from "./FormComponents/Amount";

import useExpenses from "./useExpenses";
import { expense } from "./DataProvider";
import {
  ErrorBoundary
  
} from "react-error-boundary";
 import StatsError from "./Errors/StatsError";
// import SubmitBtn from "./FormComponents/SubmitBtn";
interface myProps {
  transaction: expense;
  toggleEditing(id: string | number): void;
}

const EditTransaction = ({ transaction, toggleEditing }: myProps) => {
  const [category, setCategory] = useState<string>(transaction.category);
  const [type, setType] = React.useState<string>(transaction.type);
  const [name, setName] = useState<string>(transaction.name);
  const [amount, setAmount] = useState<number>(transaction.amount);
  const expense = useExpenses();
  const { isLight, setIsLoading } = useExpenses();
  React.useEffect(() => {
    setIsLoading(true)
              setTimeout(() => {
         setIsLoading(false)
              }, 2000);
    document.querySelector('body'
    )?.classList.add('overflow-hidden')
 return ()=>  document.querySelector('body'
    )?.classList.remove('overflow-hidden')},[])
  return (
    <div className="editModaWrapper ">
      <form
        onSubmit={(e) => {
          const date = new Date();
          const id: string | number = transaction.id;

          e.preventDefault();
          expense?.dispatch({
            type: "EDIT",
            payload: {
              name,
              type,
              category,
              amount,
              date,
              id,
            },
          });
          toggleEditing(id);
           setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
        }}
        className="my-20 mx-auto  bg-gray-500 max-sm:w-11/12 w-8/12 p-4 max-sm:p-3 flex flex-row justify-center flex-wrap max-[300px]:p-2 rounded-xl"
      >
        <ErrorBoundary FallbackComponent={StatsError}>
          <div className="w-full flex justify-center max-h-10">
          <Name isLight={isLight} name={name} setName={setName} /></div></ErrorBoundary> 

          <div className="w-full flex justify-around max-h-10"><ErrorBoundary FallbackComponent={StatsError}><TransactionType setType={setType} />
        <Categories
          isLight={isLight}
          category={transaction.category}
          setCategory={setCategory}
          /></ErrorBoundary> </div>
        <ErrorBoundary FallbackComponent={StatsError}>
        <Amount amount={amount} isLight={isLight} setAmount={setAmount} /></ErrorBoundary>
        <div className="flex justify-around p-0  w-full max-h-10">
          <input className={isLight?"bg-red-600 p-2 rounded-3xl rounded-3xl text-white font-bold p-2":"bg-red-800  rounded-3xl text-white font-bold p-1 py-"}
            type="submit"
            value="Cancel"
            onClick={() => toggleEditing(transaction.id)}
          />
          
          <input type="submit" className={isLight?"bg-violet-600 rounded-3xl text-white font-bold  p-2":"bg-violet-800 rounded-3xl p-2 text-white font-bold p-1 py-0"} value="Save Changes" />
        </div>
      </form>
    </div>
  );
};

export default EditTransaction;
