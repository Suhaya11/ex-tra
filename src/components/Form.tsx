import React, { useEffect, useState } from "react";
import { glogalContext } from "./DataProvider";
import Cateqories from "./FormComponents/Cateqories";
import Name from "./FormComponents/Name";
import TransactionType from "./FormComponents/TransactionType";
import Amount from "./FormComponents/Amount";
import SubmitBtn from "./FormComponents/SubmitBtn";
import FormDate from "./FormComponents/FormDate";
import Time from "./FormComponents/Time";
import useExpenses from "./useExpenses";

const Form = () => {
  const [name, setName] = useState<string>("");
  const [type, setType] = useState<string>("in");
  const [category, setCategory] = useState<string>("General");
  const [amount, setAmount] = useState<number>(0.0);
  const [theDate, setTheDate] = useState<Date>(new Date());

  const expense = React.useContext(glogalContext);
  const [time, setTime] = React.useState(
    new Date().toString().split(" ").slice(4, 5).join("")
  );
  const [dateTooMuch, setDateTooMuch] = React.useState(false);
  const [date, setDate] = useState<Date>(new Date());
 
  // console.log(time);
  // console.log(new Date());

  // console.log(new Date("2024-12-20T23:00:00"));
  // console.log(theDate);
const {setIsLoading}= useExpenses()
  useEffect(() => {
    const refactureDate = theDate.toISOString().split("T").slice(0, 1).join("");
    setDate(new Date(`${refactureDate}T${time}Z`));
  }, [time, theDate]);
  useEffect(() => {
   setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
},[])
  return (
    <div className="min-h-130">
      <form
        onSubmit={(e) => {
          // const date: Date = new Date();
          const id: string | number = crypto.randomUUID();
          e.preventDefault();
          if (date.getTime() - 3.6e6 > new Date().getTime()) {
            setDateTooMuch(true);
            setTimeout(() => setDateTooMuch(false), 3000);
            console.log("date:", date.getTime());
            console.log("now :", new Date().getTime());

            console.log("now:", new Date().toUTCString());
            console.log("ful date", date.toUTCString());
            console.log("ful now ", new Date());
          } else {
            setIsLoading(true)
        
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
                setTimeout(() => {
          setIsLoading(false)
                }, 2000);
          }
          setAmount(0.0)
          setName('')
          setCategory('General')
          setTheDate(new Date())
          setType('in')
          setTime(new Date().toString().split(" ").slice(4, 5).join(""))
        
        }}
        className="min-sm:w-9/12 my-3 mx-auto max-[333px]:w-10/12 border-2 p-2"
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
          <FormDate
            dateTooMuch={dateTooMuch}
            isLight={expense?.isLight}
            setTheDate={setTheDate}
          />

          <Time setTime={setTime} isLight={expense?.isLight} />
        </div>

        <Amount amount={amount} isLight={expense?.isLight} setAmount={setAmount} />
        <SubmitBtn isLight={expense?.isLight} value="Add transaction" />
      </form>
    </div>
  );
};

export default Form;
