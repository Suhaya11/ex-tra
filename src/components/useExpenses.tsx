import { glogalContext } from "./DataProvider";
import React from "react";

const useExpenses = () => {
  const context = React.useContext(glogalContext);

  if (!context)
    throw new Error("useExpenses must be used within a DataProvider");
  return context;
};
export default useExpenses;
