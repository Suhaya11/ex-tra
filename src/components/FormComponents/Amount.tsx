import React from "react";
interface myPro {
  setAmount: React.Dispatch<React.SetStateAction<number>>;
  isLight: boolean | undefined;
  amount:number
}
const Amount = ({ setAmount, isLight,amount }: myPro) => {
  return (
    <div>
      {" "}
      <label htmlFor="amount" className="font-bold">
        Amount:{" "}
      </label>
      <input
        className={isLight ? "textInput" : "textInputDark"}
        placeholder="0.00"
        type="number"
        min={0}
        name="amount"
        id="amount"
        required
        value={amount}
        onChange={(e) => setAmount(e.target.valueAsNumber)}
      />
    </div>
  );
};

export default Amount;
