// import Header from "./Header";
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
import Loading from "./Loading";
import { useEffect } from "react";
import { ErrorBoundary } from "react-error-boundary";
import StatsError from "./Errors/StatsError";
import {Header} from "./Header";


const Home = () => {

  const { expense, isLoading, setIsLoading } = useExpenses();
  useEffect(()=>{ setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);},[])

  return (
    <>
      <div
       
        className={
          expense.screenMode === "light"
            ? " bg-gray-200 min-h-150 "
            : " bg-gray-400 min-h-160 my-0 mx-auto  "
        }
      >{isLoading&&<Loading/>}
        <Header></Header>

        <Routes>
          {" "}
       
          <Route path="/login" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route element={<ProtectedRoutes/>}>
   <Route path="/" element={<ErrorBoundary FallbackComponent={StatsError}><DataList /></ErrorBoundary>} />

        
          <Route path="/stats" element={ <ErrorBoundary FallbackComponent={StatsError}><CartsContainer /></ErrorBoundary>} /> 
          <Route path="/new" element={<ErrorBoundary FallbackComponent={StatsError}><Form /></ErrorBoundary>} />
          <Route path="/about" element={<ErrorBoundary FallbackComponent={StatsError}><AboutMe /></ErrorBoundary>} />
          <Route path="/contact" element={<ErrorBoundary FallbackComponent={StatsError}><ContactMe /></ErrorBoundary>} /></Route>
        </Routes>
        <Footer />
      </div>
    </>
  );
};

export default Home;
