import { Link } from "react-router";
import useExpenses from "./useExpenses";

interface myProp {
  openSetting(): void;
  isResetOptionOpen: boolean;

  toggleRestOption(): void;
  reset(): void;
}

const Settings = ({ openSetting, toggleRestOption }: myProp) => {
  const { expense, dispatch } = useExpenses();

  const themeChanger = () => {
    if (expense.screenMode === "light") dispatch({ type: "DARK" });
    else dispatch({ type: "LIGHT" });
  };

  return (
    <div
      className={
        expense.screenMode === "light"
          ? "settingModalWrapper"
          : "settingModalWrapper Dark "
      }
      onClick={() => {
        openSetting();
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={
          expense.screenMode === "light"
            ? "settingModal bg-gray-100"
            : "settingModal bg-gray-300 text-amber-100"
        }
      >
        <ul>
          <h1 className="text-right">
            <span
              className="font-bold bg-red-800 p-1 px-2 rounded-full text-white hover:p-2 hover:px-3 hover:bg-red-900 transition-opacity select-none"
              onClick={openSetting}
            >
              X
            </span>
          </h1>
          <li>
            night mode{" "}
            <label className="switch">
              <input
                type="checkbox"
                onChange={() => {
                  themeChanger();
                }}
                checked={expense.screenMode === "dark"}
              />
              <span className="slider round"></span>
            </label>
          </li>
          <li>
            <label htmlFor="currency-select-signs">currency sign: </label>
            <select
              id="currency-select-signs"
              name="currency-sign"
              onChange={(e) => {
                dispatch({
                  type: "CHANGE_CURRENCY",
                  currency: e.currentTarget.value,
                });
              }}
              value={expense.currancy}
            >
              <option value="$">United States Dollar ($)</option>
              <option value="€">Euro (€)</option>
              <option value="£">British Pound Sterling (£)</option>
              <option value="¥">Japanese Yen (¥)</option>
              <option value="¥">Chinese Yuan (¥)</option>
              <option value="₹">Indian Rupee (₹)</option>
              <option value="$">Australian Dollar ($)</option>
              <option value="$">Canadian Dollar ($)</option>
              <option value="CHF">Swiss Franc (CHF)</option>
              <option value="₽">Russian Ruble (₽)</option>
              <option value="R$">Brazilian Real (R$)</option>
              <option value="R">South African Rand (R)</option>
              <option value="₦">Nigerian Naira (₦)</option>
              <option value="₵">Ghanaian Cedi (₵)</option>
              <option value="₪">Israeli New Shekel (₪)</option>
              <option value="฿">Thai Baht (฿)</option>
              <option value="₩">South Korean Won (₩)</option>
              <option value="₱">Philippine Peso (₱)</option>
              <option value="$">Mexican Peso ($)</option>
              <option value="AED">UAE Dirham (AED)</option>
              <option value="SAR">Saudi Riyal (SAR)</option>
            </select>
          </li>

          <li
            onClick={() => {
              if (expense.initialData.length) {
                toggleRestOption();
              } else alert("Cannot reset as there is no any transaction");
            }}
          >
            Reset Data
          </li>
          <li>
            <Link to={"/about"}>About </Link>
          </li>
          <Link to={"/contact"}>
            <li>Contact me</li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Settings;
