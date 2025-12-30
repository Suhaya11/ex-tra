import React, { useState } from "react";
import Categories from "./FormComponents/Cateqories";
import Name from "./FormComponents/Name";
import TransactionType from "./FormComponents/TransactionType";
import Amount from "./FormComponents/Amount";

import useExpenses from "./useExpenses";
import { expense } from "./DataProvider";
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
  const { isLight } = useExpenses();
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
        }}
        className="my-20 mx-auto  bg-gray-500 max-sm:w-11/12 w-8/12 p-4 max-sm:p-3 max-[300px]:p-2 rounded-xl"
      >
        <Name isLight={isLight} name={name} setName={setName} />
        <TransactionType setType={setType} />
        <Categories
          isLight={isLight}
          category={transaction.category}
          setCategory={setCategory}
        />
        <Amount isLight={isLight} setAmount={setAmount} />
        <div className="flex justify-around p-3">
          <input
            type="submit"
            value="Cancel"
            onClick={() => toggleEditing(transaction.id)}
          />
          <input type="submit" value="Save Changes" />
        </div>
      </form>
    </div>
  );
};

export default EditTransaction;
