import { useEffect } from "react";

interface myProps {
  date: Date | null;
  setDate: React.Dispatch<React.SetStateAction<Date>>;
  isLight: boolean | undefined;
}
const FormDate = ({ date, setDate, isLight }: myProps) => {
  useEffect(() => console.log(date), [date]);
  return (
    <div>
      <label htmlFor="date"> Date</label>{" "}
      <input
        className={isLight ? "textInput" : "textInputDark"}
        type="date"
        name="date"
        id="date"
        onChange={(e) => setDate(new Date(e.target.value))}
      />
    </div>
  );
};

export default FormDate;
