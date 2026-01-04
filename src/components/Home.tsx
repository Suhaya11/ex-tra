import Header from "./Header";
import DataList from "./DataList";
// import Form from "./Form";

import Form from "./Form";
import { Route, Routes } from "react-router-dom";

import useExpenses from "./useExpenses";
// import Charts from "./charts/BalancesCharts";
import CartsContainer from "./CartsContainer";
import Footer from "./Footer";
import AboutMe from "./AboutMe";
import ContactMe from "./ContactMe";
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import ProtectedRoutes from "./ProtectedRoutes";

const Home = () => {

  const { expense } = useExpenses();

  return (
    <>
      <div
        className={
          expense.screenMode === "light"
            ? "mx-2 bg-gray-200 min-h-150"
            : "mx-2 bg-gray-400 min-h-160"
        }
      >
        <Header></Header>

        <Routes>
          {" "}
       
          <Route path="/login" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route element={<ProtectedRoutes/>}>
   <Route path="/" element={<DataList />} />

            
          <Route path="/stats" element={<CartsContainer />} />
          <Route path="/new" element={<Form />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/contact" element={<ContactMe />} /></Route>
        </Routes>
        <Footer />
      </div>
    </>
  );
};

export default Home;
