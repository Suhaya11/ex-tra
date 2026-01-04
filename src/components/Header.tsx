import React from "react";
import { Link } from "react-router";
import Settings from "./Settings";
import useExpenses from "./useExpenses";

const Header = () => {
  const { expense, dispatch, isLoggedIn } = useExpenses();
  const [isSetting, setIsSetting] = React.useState(false);
  function openSettion() {
    setIsSetting(isSetting ? false : true);
  }
  const [isResetOptionOpen, setIsResetOptionOpen] = React.useState(false);
  const toggleRestOption = () => {
    setIsResetOptionOpen(isResetOptionOpen ? false : true);
    setIsSetting(false);
  };

  const reset = () => {
    dispatch({ type: "RESET" });
    toggleRestOption();
  };
  return (
    <>
      <header className="flex justify-end">
        {isLoggedIn ? (
          <ul className=" flex  mr-3 p-3 flex-wrap flex-row">
            <li
              className={
                expense.screenMode === "light"
                  ? "lightNavLink navLink"
                  : "navLink darkNavLink"
              }
            >
              <Link to={"/"}>Home</Link>
            </li>
            <li
              className={
                expense.screenMode === "light"
                  ? "lightNavLink navLink"
                  : "navLink darkNavLink"
              }
            >
              <Link to={"/stats"}>Statistics</Link>
            </li>
            <li
              className={
                expense.screenMode === "light"
                  ? "lightNavLink  navLink "
                  : "navLink darkNavLink"
              }
            >
              <Link to={"/new"}>New</Link>{" "}
            </li>
            <li
              className={
                expense.screenMode === "light"
                  ? "lightNavLink  navLink "
                  : "darkNavLink   navLink "
              }
              onClick={openSettion}
            >
              Settings
            </li>
          </ul>
        ) : (
          <ul className="flex  mr-3 p-3 flex-wrap flex-row">
            <Link to={"/login"}>
              <li
                className={
                  expense.screenMode === "light"
                    ? "lightNavLink navLink"
                    : "darkNavLink navLink"
                }
              >
                Login
              </li>
            </Link>
            <Link to={"/signup"}>
              <li
                className={
                  expense.screenMode === "light"
                    ? "lightNavLink navLink"
                    : "darkNavLink navLink"
                }
              >
                Sign up
              </li>
            </Link>
          </ul>
        )}
      </header>{" "}
      {isSetting && (
        <Settings
          isResetOptionOpen={isResetOptionOpen}
          openSetting={openSettion}
          reset={reset}
          toggleRestOption={toggleRestOption}
        />
      )}
      {isResetOptionOpen && (
        <Modal
          action="Reset"
          agreeModal={reset}
          disAgreeModal={toggleRestOption}
          message={
            <p className="text-center p-3 font-bold mt-15">
              Do you really intended to delete history for All your transactions{" "}
              <span className="text-3xl inline-block bg-red-700 p-2 rounded-3xl px-5 animate-pulse">
                !
              </span>
            </p>
          }
        />
      )}
    </>
  );
};
import Modal from "./Modal";

export default Header;
