import { Navigate, Outlet } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { authModel } from "@/modules/auth/models/authModel";
import { AppRoutes } from "@/modules/auth/utils/const";

const ProtectedRoute = observer(() => {
  if (authModel.token) {
    return <Outlet />;
  } else {
    return <Navigate to={AppRoutes.Login} replace />;
  }
});

export default ProtectedRoute;
