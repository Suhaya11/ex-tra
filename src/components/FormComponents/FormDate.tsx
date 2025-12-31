interface myProps {
  setTheDate: React.Dispatch<React.SetStateAction<Date>>;
  isLight: boolean | undefined;
  dateTooMuch: boolean;
}
const FormDate = ({ setTheDate, isLight, dateTooMuch }: myProps) => {
  return (
    <div className="relative">
      <label htmlFor="date"> Date</label>{" "}
      <input
        className={isLight ? "textInput" : "textInputDark"}
        type="date"
        name="date"
        id="date"
        max={new Date().toISOString().split("T")[0]}
        onChange={(e) => {
          console.log("added date", new Date(e.target.value));

          setTheDate(new Date(e.target.value));
        }}
      />{" "}
      {dateTooMuch && (
        <span className="absolute bg-red-600 font-bold p-3 w-50 animate-pulse">
          Make the transaction first !{" "}
        </span>
      )}
    </div>
  );
};

export default FormDate;
