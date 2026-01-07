import React from "react";
import { Link ,useNavigate} from "react-router";
import useExpenses from "./useExpenses";

const SignUp = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const { isLight, signDispatch, setIsLoggedIn,setIsLoading } = useExpenses();
  const [password, setPassword] = React.useState("");
  const [comfirmPassword, setComfirmPassword] = React.useState("");
  const [fname, setFname] = React.useState("");
  const [lname, setLname] = React.useState("");
  const [sname, setSname] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [currency, setCurrency] = React.useState("");
  const [passwordStrenth, setPasswordStrenth] = React.useState("");
  const [passwordStrenthClass, setPasswordStrenthClass] = React.useState(
    "passwordStrenth text-red-600"
  );
  const navigate = useNavigate()

  return (
    <div className=" min-h-130">
      <div className="formWrapper my-20 mx-auto ">
        {" "}
        <h2 className="text-center font-bold ">SIGN UP</h2>
        <form
          onSubmit={(event) => {
           
            if (
              password &&
              comfirmPassword &&
              passwordStrenth !== "Weak" &&
              fname &&
              fname &&
              email
            ) {
              signDispatch({
                action: "SIGNUP",
                payload: {
                  lname,
                  sname,
                  fname,
                  email,
                  password,
                  isLoggedIn: true,
                  userState: {
                    currancy: currency,
                    initialData: [],
                    screenMode: "light",
                    sort: "date",
                    isLoading:false
                  },
                },
              });
navigate('/')
              setIsLoggedIn(true);
               setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
            } else {
               event.preventDefault();
            }
          }}
          className={
            "sm:w-8/12  my-0 mx-auto p-3 flex flex-wrap flex-row gap-5 border-2 rounded-2xl " +
            (isLight ? " bg-white " : " bg-gray-800 text-gray-200 ")
          }
         
        >
          <div className="w-fit">
            {" "}
            <label htmlFor="fname">FistName</label>{" "}
            <input
              type="text"
              name="fname"
              id="fname"
              className={isLight ? "textInput" : "textInputDark"}
              required
              placeholder="Fist Name(required)"
              value={fname}
              onChange={(e) => setFname(e.target.value)}
            />
          </div>{" "}
          <div className="w-fit">
            {" "}
            <label htmlFor="lname">LastName</label>{" "}
            <input
              type="text"
              name="lname"
              id="lname"
              className={isLight ? "textInput" : "textInputDark"}
              required
              placeholder="Last name (required)"
              value={lname}
              onChange={(e) => setLname(e.target.value)}
            />
          </div>{" "}
          <div className="w-fit">
            {" "}
            <label htmlFor="sname">Surname</label>{" "}
            <input
              type="text"
              name="sname"
              id="sname"
              className={isLight ? "textInput" : "textInputDark"}
              placeholder="Surname (optional)"
              value={sname}
              onChange={(e) => setSname(e.target.value)}
            />
          </div>{" "}
          <div className="w-fit min-[910]:w-full">
            {" "}
            <label htmlFor="email">email</label>{" "}
            <input
              type="email"
              name="email"
              id="email"
              className={isLight ? "textInput" : "textInputDark"}
              placeholder="suhaya@example.com (required)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>{" "}
          <div className="w-fit relative">
            {" "}
            <label htmlFor="Password">Password</label>{" "}
            <input
              type={showPassword ? "text" : "Password"}
              name="Password"
              id="Password"
              className={isLight ? "textInput" : "textInputDark"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (!e.target.value.length) setPasswordStrenth("");
                else if (e.target.value.length <= 4) {
                  setPasswordStrenth("Weak Passaword");
                  setPasswordStrenthClass("passwordStrenth text-red-600");
                } else if (e.target.value.length <= 6) {
                  setPasswordStrenth(" Moderate Passaword");
                  setPasswordStrenthClass("passwordStrenth text-yellow-800");
                } else if (e.target.value.length <= 8) {
                  setPasswordStrenth("Strong Passaword");
                  setPasswordStrenthClass("passwordStrenth text-green-600");
                } else {setPasswordStrenth("Exellent Password");
  setPasswordStrenthClass("passwordStrenth text-blue-600")
                  
                }
              }}
              placeholder="Password"
              required
            />{" "}
            <p className={passwordStrenthClass}>{passwordStrenth}</p>
          </div>{" "}
          <div className="w-fit relative">
            {" "}
            <label htmlFor="confirmPassword">confirm Password</label>{" "}
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              id="confirmPassword"
              className={isLight ? "textInput" : "textInputDark"}
              value={password ? comfirmPassword : ""}
              onChange={(e) => setComfirmPassword(e.target.value)}
              placeholder="Confirm password"
              required
              disabled={!password}
            />
            {comfirmPassword && password !== comfirmPassword && (
              <p className="passwordStrenth text-red-600">password mismatch</p>
            )}
          </div>
          <div>
            <input
              className="textInput"
              type="checkbox"
              name="show"
              id="show"
              onChange={() => setShowPassword(!showPassword)}
            />{" "}
            <label htmlFor="show">Show Password</label>
          </div>
          <div>
            <label htmlFor="currency">Currency</label>
            <select
              name="currency"
              id="currency "
              className={isLight ? "textInput" : "textInputDark"}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {" "}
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
          </div>
          <div className="flex justify-end w-full text-right content-end ">
            <input
              type="submit"
              value="Sign up"
              className={
                isLight
                  ? " bg-violet-600 text-white font-bold p-2 px-3 rounded-3xl hover:bg-violet-900"
                  : " bg-violet-900 text-white font-bold p-2 px-3 rounded-3xl hover:bg-violet-600"
              }
            />
          </div>
        </form>
        <p>
          Alrady have account ? <Link to={"/login"}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
