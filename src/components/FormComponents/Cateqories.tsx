interface myProps {
  setCategory: React.Dispatch<React.SetStateAction<string>>;
  category: string;
  isLight: boolean | undefined;
}

const Cateqories = ({ setCategory, category, isLight }: myProps) => {
  return (
    <div className="my-3">
      <select
        name="category"
        id="category"
        className={isLight ? "textInput border" : " border textInputDark"}
        onChange={(e) => {
          setCategory(e.target.value);
        }}
      >
        <option disabled={category !== "General"}>Category</option>
        <option value="health">Health</option>{" "}
        <option value="family">Family</option>
        <option value="entertainment">Entertainment</option>
        <option value="educatin">Education</option>
        <option value="relationship">Relation ships</option>
        <option value="charity">Charity</option>
        <option value={"custom"}>custom category</option>
      </select>{" "}
      {category === "custom" && (
        <input
          type="text"
          name="customCategory"
          id="customCategory"
          className="border-2 outline-0 textInput "
          placeholder="new categoty ....."
          onBlur={(e) => setCategory(e.target.value)}
        />
      )}
    </div>
  );
};

export default Cateqories;
