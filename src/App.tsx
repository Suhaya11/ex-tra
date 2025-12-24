import { BrowserRouter } from "react-router";
import Home from "./components/Home";
import DataProvider from "./components/DataProvider";

const App = () => {
  return (
    <div className="cursor-default m-0 p-0 box-border">
      <BrowserRouter>
        <DataProvider>
          <Home />
        </DataProvider>
      </BrowserRouter>
    </div>
  );
};

export default App;
