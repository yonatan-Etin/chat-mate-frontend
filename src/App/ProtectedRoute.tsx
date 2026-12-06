import { Navigate, Outlet } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { authModel } from "@/modules/auth/models/authModel";
import { AuthRoutes } from "@/modules/auth/utils/const";

const ProtectedRoute = observer(() => {
  if (authModel.token) {
    return <Outlet />;
  } else {
    return <Navigate to={AuthRoutes.Login} replace />;
  }
});

export default ProtectedRoute;
