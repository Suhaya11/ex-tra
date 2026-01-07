import React from "react";
import { Link } from "react-router";
import Settings from "./Settings";
import useExpenses from "./useExpenses";
import Modal from "./Modal";
export const Header = () => {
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
      <header className={expense.screenMode === 'light'? " flex justify-end fixed top-0 w-full bg-gray-200 z-50":" z-50 flex justify-end fixed top-0  bg-gray-400 w-full"}>
        {isLoggedIn ? (
          <ul className=" flex  mr-3 p-2 flex-wrap flex-row">

           <Link to={"/"}> 
            <li onClick={()=> {if(isSetting) openSettion()}}
              className={
                expense.screenMode === "light"
                  ? "lightNavLink navLink max-[336px]:text-xs"
                  : "navLink darkNavLink  max-[336px]:text-xs"
              }
            >
              Home
            </li></Link>
            <Link to={"/stats"}><li onClick={()=> {if(isSetting) openSettion()}}
              className={
                expense.screenMode === "light"
                  ? "lightNavLink navLink max-[336px]:text-xs"
                  : "navLink darkNavLink max-[336px]:text-xs"
              }
            >
              Statistics
            </li></Link>
         <Link to={"/new"}>   <li onClick={()=> {if(isSetting) openSettion()}}
              className={
                expense.screenMode === "light"
                  ? "lightNavLink  navLink  max-[336px]:text-xs"
                  : "navLink darkNavLink max-[336px]:text-xs"
              }
            >
              New{" "}
            </li></Link>
            <li
              className={
                expense.screenMode === "light"
                  ? "lightNavLink  navLink  max-[336px]:text-xs"
                  : "darkNavLink   navLink  max-[336px]:text-xs"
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
      <br /><br />
    </>
  );
};



