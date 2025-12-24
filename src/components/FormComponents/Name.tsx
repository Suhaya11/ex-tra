import React from "react";
interface myPro {
  setName: React.Dispatch<React.SetStateAction<string>>;
  name: string;
}
const Name = ({ setName, name }: myPro) => {
  return (
    <div className="flex justify-center gap-2">
      <label className="font-bold p-2" htmlFor="name">
        Name:
      </label>
      <input
        id="name"
        className="textInput"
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
