import React from "react";
interface myProps {
  isLight: boolean | undefined;
}
const Time = ({ isLight }: myProps) => {
  return (
    <div>
      <label htmlFor="time"> Time</label>{" "}
      <input
        type="time"
        name="time"
        id="time"
        className={isLight ? "textInput" : "textInputDark"}
      />
    </div>
  );
};

export default Time;
