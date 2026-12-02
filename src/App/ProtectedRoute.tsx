import { Navigate, Outlet } from "react-router-dom";
import { AuthModel } from "../modules/auth/models/authModel";
import { AuthRoutes } from "../modules/auth/types/authRoutes";

const ProtectedRoute = () => {
  return AuthModel.isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to={AuthRoutes.Login} replace />
  );
};

export default ProtectedRoute;
