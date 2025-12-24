interface myProp {
  value: string;
}
const SubmitBtn = ({ value }: myProp) => {
  return (
    <div className="flex justify-end p-3">
      <input
        type="submit"
        value={value}
        className="bg-violet-600 p-3 rounded-3xl text-white font-bold"
      />
    </div>
  );
};

export default SubmitBtn;
