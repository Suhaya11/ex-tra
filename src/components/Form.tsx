import React, { useState } from "react";
import { glogalContext } from "./DataProvider";
import Cateqories from "./FormComponents/Cateqories";
import Name from "./FormComponents/Name";
import TransactionType from "./FormComponents/TransactionType";
import Amount from "./FormComponents/Amount";
import SubmitBtn from "./FormComponents/SubmitBtn";
import FormDate from "./FormComponents/FormDate";
import Time from "./FormComponents/Time";

const Form = () => {
  const [name, setName] = useState<string>("");
  const [type, setType] = useState<string>("in");
  const [category, setCategory] = useState<string>("General");
  const [amount, setAmount] = useState<number>(0.0);
  const [date, setDate] = useState<Date>(new Date());
  const expense = React.useContext(glogalContext);
  console.log(new Date());

  return (
    <div className="border-2 border-blue-500 min-h-130">
      <form
        onSubmit={(e) => {
          // const date: Date = new Date();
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

        <Name isLight={expense?.isLight} name={name} setName={setName} />
        <div className="flex flex-row flex-wrap justify-around">
          <TransactionType setType={setType} />
          <Cateqories
            isLight={expense?.isLight}
            category={category}
            setCategory={setCategory}
          />
        </div>
        <div className="flex flex-row flex-wrap justify-around">
          <FormDate isLight={expense?.isLight} date={date} setDate={setDate} />

          <Time isLight={expense?.isLight} />
        </div>

        <Amount isLight={expense?.isLight} setAmount={setAmount} />
        <SubmitBtn isLight={expense?.isLight} value="Add transaction" />
      </form>
    </div>
  );
};

export default Form;
