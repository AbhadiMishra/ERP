import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Wrapper from "./components/frontend/Wrapper";
import Login from "./components/frontend/Login";
import ForgotPassword from "./components/frontend/ForgotPass";
import Signup from "./components/frontend/SignUp";
import DeleteUpdate from "./components/frontend/Delete_Update";
import Dashboard from "./components/frontend/Dashboard";
import { ProtectedRoute } from "./components/ProtectedRoutes/ProtectedRoute";
import { useEffect } from "react";
import { toast } from "react-toastify";
import StaffData from "./components/frontend/StaffData";
import StudentProfile from "./components/frontend/Student_Page";
import { useDispatch } from "react-redux";
import { checkAuth } from "./components/reduxStore/authSlice";
import { injectStore } from "./api_gateway/interceptors";
import store from "./components/reduxStore/store";
import NewUser from "./components/frontend/NewUser.jsx";

export default function App() {
    const location = useLocation();
    const dispatch = useDispatch();
    injectStore(store);

    useEffect(() => {
        // Every time the path changes, clear old toasts
        toast.dismiss();
        dispatch(checkAuth());
    }, []);
    return (
        <Routes>
            <Route path='/student' element={<StudentProfile />} />
            <Route
                path='/'
                element={
                    <Wrapper>
                        <Login />
                    </Wrapper>
                }
            />
            <Route
                path='/forgot'
                element={<Wrapper children={<ForgotPassword />}></Wrapper>}
            />
            <Route element={<ProtectedRoute />}>
                <Route
                    path='/signup'
                    element={
                        <Wrapper>
                            <Signup />
                        </Wrapper>
                    }
                />
                <Route
                    path='/manage'
                    element={<Wrapper children={<DeleteUpdate />}></Wrapper>}
                />
                <Route path='/dashboard' element={<Dashboard />} />
                <Route path='/staff/:id' element={<StaffData />} />
                <Route path='/newuser' element={<NewUser />} />
            </Route>
        </Routes>
    );
}
