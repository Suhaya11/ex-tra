import React from "react";
import useExpenses from "./useExpenses";
import { Link } from "react-router";

const SignIn = () => {
  const { isLight } = useExpenses();
  const [showPassword, setShowPassword] = React.useState(false);
  return (
    <div>
      <form className="sm:w-5/12 max-sm:w-10/12 border my-30 mx-auto flex flex-wrap flex-row justify-between gap-4 p-2">
        <div>
          <label htmlFor="email">Email</label>{" "}
          <input
            type="email"
            name="email"
            id="email"
            className={isLight ? "textInput" : "textInputDark"}
            placeholder="suhaya@example.com"
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            id="password"
            className={isLight ? "textInput" : "textInputDark"}
          />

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
        <div className="flex border justify-end w-full">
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
