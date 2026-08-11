import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

// Pages
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import SubmitGrievance from "../pages/SubmitGrievance";
import MyGrievances from "../pages/MyGrievances";
import OfficerDashboard from "../pages/OfficerDashboard";
import AdminDashboard from "../pages/AdminDashboard";

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user?.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
};

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Citizen Routes */}
                <Route path="/submit" element={
                    <ProtectedRoute allowedRoles={["CITIZEN"]}>
                        <SubmitGrievance />
                    </ProtectedRoute>
                } />
                <Route path="/my-grievances" element={
                    <ProtectedRoute allowedRoles={["CITIZEN"]}>
                        <MyGrievances />
                    </ProtectedRoute>
                } />

                {/* Officer Routes */}
                <Route path="/officer" element={
                    <ProtectedRoute allowedRoles={["OFFICER"]}>
                        <OfficerDashboard />
                    </ProtectedRoute>
                } />

                {/* Admin Routes */}
                <Route path="/admin" element={
                    <ProtectedRoute allowedRoles={["ADMIN"]}>
                        <AdminDashboard />
                    </ProtectedRoute>
                } />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;