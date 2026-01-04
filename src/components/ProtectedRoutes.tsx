import { Outlet,Navigate } from "react-router"

const ProtectedRoutes = () => {

    

    const AreThere = localStorage.getItem('ex-tra-Users')


    
    const isThere = localStorage.getItem('current-ex-tra-user');
    if (AreThere === null || AreThere === 'undefined' || !AreThere) {
        return <Navigate to="/signup" />;
    }
    if (isThere === null || isThere === 'undefined') {
        return <Navigate to="/login" />;
    }
    
  else return <Outlet /> 
}

export default ProtectedRoutes
