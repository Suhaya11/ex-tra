import React from "react";
import { Link } from "react-router";

const Header = () => {
  return (
    <header className="flex justify-end">
      <ul className=" flex gap-6 mr-3 p-3">
        <li className="navLink">
          <Link to={"/"}>Home</Link>
        </li>
        <li className="navLink">
          <Link to={"/new"}>Add Transaction</Link>{" "}
        </li>
        <li className="navLink">Settings</li>
      </ul>
    </header>
  );
};

export default Header;
