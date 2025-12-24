import Header from "./Header";
import DataList from "./DataList";
// import Form from "./Form";

import Form from "./Form";
import { Route, Routes } from "react-router-dom";
import Balance from "./Balance";
const Home = () => {
  return (
    <>
      <div className="mx-2 bg-gray-200">
        <Header></Header>
        <Balance />
        <Routes>
          {" "}
          <Route path="/" element={<DataList />} />
          <Route path="/new" element={<Form />} />
        </Routes>
      </div>
    </>
  );
};

export default Home;
