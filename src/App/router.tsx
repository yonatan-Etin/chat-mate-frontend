import { createBrowserRouter, Navigate } from "react-router-dom";
import ChatPage from "@/pages/ChatPage";
import LoginPage from "@/pages/LoginPage";
import { AppRoutes } from "@/modules/auth/utils/const";
import ProtectedRoute from "@/App/ProtectedRoute";

const router = createBrowserRouter([
  { path: AppRoutes.Login, element: <LoginPage /> },
  {
    path: "*",
    element: <Navigate to={AppRoutes.Login} replace />,
  },
  {
    element: <ProtectedRoute />,
    children: [{ path: `${AppRoutes.Chat}/:chatId?`, element: <ChatPage /> }],
  },
]);

export default router;
