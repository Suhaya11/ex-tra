import React from "react";
interface myPro {
  setAmount: React.Dispatch<React.SetStateAction<number>>;
}
const Amount = ({ setAmount }: myPro) => {
  return (
    <div>
      {" "}
      <label htmlFor="amount" className="font-bold">
        Amount:{" "}
      </label>
      <input
        className="textInput"
        placeholder="0.00"
        type="number"
        min={0}
        name="amount"
        id="amount"
        required
        onChange={(e) => setAmount(e.target.valueAsNumber)}
      />
    </div>
  );
};

export default Amount;
