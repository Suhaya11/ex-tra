import React from "react";
interface myProps {
  isLight: boolean | undefined;
  setTime: React.Dispatch<React.SetStateAction<string>>;
}
const Time = ({ isLight, setTime }: myProps) => {
  return (
    <div>
      <label htmlFor="time"> Time</label>{" "}
      <input
        type="time"
        name="time"
        id="time"
        className={isLight ? "textInput" : "textInputDark"}
        onChange={(e) => {
          setTime(e.target.value);
        }}
      />
    </div>
  );
};

export default Time;
