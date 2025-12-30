import React from "react";
interface myPro {
  setName: React.Dispatch<React.SetStateAction<string>>;
  name: string;
  isLight: boolean | undefined;
}
const Name = ({ isLight, setName, name }: myPro) => {
  return (
    <div className="flex justify-center gap-2">
      <label className="font-bold p-2" htmlFor="name">
        Name:
      </label>
      <input
        id="name"
        className={isLight ? "textInput" : "textInputDark"}
        type="text"
        placeholder="name your transaction"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
};

export default Name;
