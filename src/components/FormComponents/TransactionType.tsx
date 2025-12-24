import React from "react";
interface myprop {
  setType: React.Dispatch<React.SetStateAction<string>>;
}
const TransactionType = ({ setType }: myprop) => {
  return (
    <div className=" my-2 mx-auto">
      {" "}
      <h3 className="font-bold ">Transaction type</h3>
      <label htmlFor="income">In</label>{" "}
      <input
        type="radio"
        name="type"
        id="income"
        onClick={() => setType("in")}
        className="mr-3"
      />
      <label htmlFor="spent">Out</label>
      <input
        type="radio"
        name="type"
        id="spent"
        onClick={() => setType("out")}
      />
    </div>
  );
};

export default TransactionType;
