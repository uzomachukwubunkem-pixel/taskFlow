import { Routes, Route } from "react-router-dom";
import Error404 from "../../pages/Error404";
import Login from "../../pages/Login";
import Signup from "../../pages/SignUp";
import Dashboard from "../../pages/Dashboard";
import Projects from "../../pages/Projects";
import Tasks from "../../pages/Task";
import Home from "../../pages/Home";
import ProtectedRoute from "../ProtectedRoute";
import CalendarPage from "../../pages/CalendarPage";
import PublicRoute from "./PublicRoute";
const AppRouter = () => {
  return (
    <>
      <Routes>
        
<Route path="/login" element={ <PublicRoute>  <Login/></PublicRoute>  }/>
<Route path="*" element={<Error404/>}/>
<Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
<Route path="/calendar" element={<ProtectedRoute><CalendarPage/></ProtectedRoute>}/>
<Route path="/projects" element={<ProtectedRoute><Projects/></ProtectedRoute>}/>
<Route path="/tasks" element={<ProtectedRoute><Tasks/></ProtectedRoute>}/>
<Route path="/signup" element={<PublicRoute><Signup/></PublicRoute>}/>
<Route path="/" element={<Home/>}/>
      </Routes>
    </>
  );
};
export default AppRouter;
