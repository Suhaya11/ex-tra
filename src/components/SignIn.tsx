import React from "react";
import useExpenses from "./useExpenses";
import { Link ,useNavigate} from "react-router";

const SignIn = () => {
  const { isLight, signDispatch, signState, setIsLoggedIn ,setIsLoading} = useExpenses();
  const [showPassword, setShowPassword] = React.useState(false);
  const [loginEmail, setLoginEmail] = React.useState("");
  const [loginPassword, setLoginPassword] = React.useState("");
  const [wrongInput, setWrongInput] = React.useState("");
  const navigate = useNavigate()
  
  return (
    <div>
      <form
        className="sm:w-5/12 max-sm:w-10/12 my-30 mx-auto flex flex-wrap flex-row justify-between gap-4 p-2"
        onSubmit={(e) => {
         
          const stored = localStorage.getItem("current-ex-tra-user") || null;
          const Logged = stored ? JSON.parse(stored) : null;

          if (Logged) {
            setWrongInput("User Alrady exist !!!");
            e.preventDefault()
            return;
          }
          console.log("Searching for:", loginEmail, loginPassword);
          console.log("Current Users in State:", signState);
          const userFound = signState.find(
            (user) =>
              user.email === loginEmail && user.password === loginPassword
          );

          if (userFound){
            signDispatch({
              action: "SIGNIN",
              payload: { email: loginEmail, password: loginPassword },
            });
            setIsLoggedIn(true);
            navigate('/')
              setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
          }  else {
            setWrongInput("wrong email or password");
            console.log("now user foutnt");e.preventDefault();
          }
        }}
      >
        <div>
          <label htmlFor="email">Email</label>{" "}
          <input
            type="email"
            name="email"
            id="email"
            className={isLight ? "textInput" : "textInputDark"}
            placeholder="suhaya@example.com"
            onChange={(e) => setLoginEmail(e.target.value)}
            value={loginEmail}
            onFocus={() => setWrongInput("")}
          />
        </div>
        <div className="relative">
          <label htmlFor="password">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            id="password"
            className={isLight ? "textInput" : "textInputDark"}
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            onFocus={() => setWrongInput("")}
          />
          {wrongInput && (
            <p  className="passwordStrenth pointer-events-none text-red-600">{wrongInput}</p>
          )}
          <div>
            {" "}
            <input
              type="checkbox"
              name="show"
              id="show"
              onChange={() => setShowPassword(!showPassword)}
            />{" "}
            <label htmlFor="show">Show password</label>
          </div>
        </div>
        <div className="flex  justify-end w-full">
          <input
            type="submit"
            value="Login"
            className={
              isLight
                ? "p-2 px-3 rounded-3xl mr-2 bg-violet-600 text-white font-bold hover:bg-violet-900"
                : "p-2 px-3 rounded-3xl mr-2 bg-violet-900 text-white font-bold hover:bg-violet-600"
            }
          />
        </div>
      </form>
      <div>
        <p>
          Don't have account ? <Link to={"/signup"}>Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
