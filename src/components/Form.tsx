import React, { useState } from "react";
import { glogalContext } from "./DataProvider";
import Cateqories from "./FormComponents/Cateqories";
import Name from "./FormComponents/Name";
import TransactionType from "./FormComponents/TransactionType";
import Amount from "./FormComponents/Amount";
import SubmitBtn from "./FormComponents/SubmitBtn";

const Form = () => {
  const [name, setName] = useState<string>("");
  const [type, setType] = useState<string>("in");
  const [category, setCategory] = useState<string>("General");
  const [amount, setAmount] = useState<number>(0.0);

  const expense = React.useContext(glogalContext);

  return (
    <div className="border-2 border-blue-500">
      <form
        onSubmit={(e) => {
          const date = new Date();
          const id: string | number = crypto.randomUUID();

          e.preventDefault();
          expense?.dispatch({
            type: "ADD",
            payload: {
              name,
              type,
              category,
              amount,
              date,
              id,
            },
          });
        }}
        className="min-sm:w-9/12 my-3 mx-auto border-2 p-2"
      >
        <h3 className="text-center text-xl font-bold m-4">
          Add new Transaction
        </h3>

        <Name name={name} setName={setName} />
        <TransactionType setType={setType} />
        <Cateqories category={category} setCategory={setCategory} />
        <Amount setAmount={setAmount} />
        <SubmitBtn value="Add transaction" />
      </form>
    </div>
  );
};

export default Form;
