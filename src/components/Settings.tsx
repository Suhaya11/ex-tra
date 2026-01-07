import { Link, useNavigate } from "react-router";
import useExpenses from "./useExpenses";
import React from "react";

import Modal from "./Modal";
import MyPic from "./MyPic";
import { User } from "./DataProvider";

interface myProp {
  openSetting(): void;
  isResetOptionOpen: boolean;

  toggleRestOption(): void;
  reset(): void;
}

const Settings = ({ openSetting, toggleRestOption }: myProp) => {
  const { expense, dispatch ,signDispatch,setIsLoggedIn,setIsLoading} = useExpenses();
  const [isLogout, setIsLogout] = React.useState(false)
  const navigate = useNavigate()
  const themeChanger = () => {
    if (expense.screenMode === "light") dispatch({ type: "DARK" });
    else dispatch({ type: "LIGHT" });
  };
  // React.useEffect(()=> {
  //    setIsLoading(true)
  //              setTimeout(() => {
  //         setIsLoading(false)
  //       }, 2000);
  // },[])
  React.useEffect(() => {
    document.querySelector('body')?.classList.add('overflow-hidden')
    
    return ()=>document.querySelector('body')?.classList.remove('overflow-hidden')
  }, []
  
  
  )
  const closeLogOutModal = () => {
   setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
  setIsLogout(false)
  openSetting()
  }
  const isThere = localStorage.getItem('current-ex-tra-user');
  const currentUser:User = isThere ? JSON.parse(isThere) : null;
  const agrredModal = () => {

    if (!isThere || isThere == undefined || isThere =='undefined') closeLogOutModal()
    else {
       setIsLoading(true)
        
  const theCurrentUser = JSON.parse(isThere)
      signDispatch({ action: 'LOGOUT', payload: theCurrentUser })
      console.log(theCurrentUser);
      setIsLoggedIn(false)
      setIsLogout(false)
      navigate('/login')

      openSetting()
           setTimeout(() => {
          setIsLoading(false)
        }, 2000);}
    
  }
  return (
    <div
      className={
        expense.screenMode === "light"
          ? "settingModalWrapper"
          : "settingModalWrapper  Dark "
      }
      onClick={() => {
        openSetting();
      }}
    >{isLogout && <Modal action="LOGUT" message={
<p className="text-center p-3 font-bold mt-20"> DO YOU REALLY WANNA LOGOUT ?

</p>
} disAgreeModal={closeLogOutModal} agreeModal={ agrredModal
          }
          
          
          />}
      <div
        onClick={(e) => e.stopPropagation()}
        className={
          expense.screenMode === "light"
            ? "settingModal s max-[333px]:overflow-y-scroll bg-gray-100"
            : "settingModal   max-[333px]:overflow-y-scroll bg-gray-300 text-amber-100"
        }
      ><h1 className="text-right">
            <span
              className="font-bold bg-red-800 p-1 px-2 rounded-full text-white hover:p-2 hover:px-3 hover:bg-red-900 transition-opacity select-none"
              onClick={openSetting}
            >
              X
            </span>
          </h1>
        <div>
<MyPic isSetting={true}/>
          <h1 className="font-bold text-center capitalize">{currentUser? `${currentUser.fname} ${ currentUser.lname}`:''  }</h1>
        </div>
        <ul>
          
          <li>
            night mode{" "}
            <label className="switch">
              <input
                type="checkbox"
                onChange={() => {
                   setIsLoading(true)
          
                  openSetting()
                  setTimeout(() => {
       themeChanger();
          setIsLoading(false)
        }, 2000);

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

                setIsLoading(true)
                dispatch({
                  type: "CHANGE_CURRENCY",
                  currency: e.currentTarget.value,
                });
                 
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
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
          <li onClick={()=> setIsLogout(true)}>
            Log out 
          </li> 
          
          
          <li onClick={openSetting}>
            <Link to={"/about"}>About </Link>
          </li>
          <Link to={"/contact"}>
            <li onClick={openSetting}>Contact me</li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Settings;
