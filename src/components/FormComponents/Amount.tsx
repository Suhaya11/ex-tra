import React from "react";
interface myPro {
  setAmount: React.Dispatch<React.SetStateAction<number>>;
  isLight: boolean | undefined;
}
const Amount = ({ setAmount, isLight }: myPro) => {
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
        onChange={(e) => setAmount(e.target.valueAsNumber)}
      />
    </div>
  );
};

export default Amount;
