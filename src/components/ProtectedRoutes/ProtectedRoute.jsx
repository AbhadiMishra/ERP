import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export const ProtectedRoute = () => {
    const { isAuthenticated, loading } = useSelector((state) => state.auth);

    if (loading) return <p>Loading...</p>; // Or a Spinner
    return isAuthenticated ? <Outlet /> : <Navigate to='/' />;
};
