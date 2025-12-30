interface myProp {
  value: string;
  isLight: boolean | undefined;
}
const SubmitBtn = ({ value, isLight }: myProp) => {
  return (
    <div className="flex justify-end p-3">
      <input
        type="submit"
        value={value}
        className={
          isLight
            ? "bg-violet-600 p-3 rounded-3xl text-white font-bold"
            : "bg-violet-900 p-3 rounded-3xl text-white font-bold"
        }
      />
    </div>
  );
};

export default SubmitBtn;
