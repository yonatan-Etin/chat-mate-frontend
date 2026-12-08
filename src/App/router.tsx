import { createBrowserRouter, Navigate } from "react-router-dom";
import ChatPage from "@/modules/chat/components/ChatPage";
import LoginPage from "@/modules/auth/components/LoginPage";
import { AuthRoutes } from "@/modules/auth/utils/const";
import ProtectedRoute from "@/App/ProtectedRoute";

const router = createBrowserRouter([
  { path: AuthRoutes.Login, element: <LoginPage /> },
  {
    path: "*",
    element: <Navigate to={AuthRoutes.Login} replace />,
  },

  {
    element: <ProtectedRoute />,
    children: [{ path: AuthRoutes.Chat, element: <ChatPage /> }],
  },
]);

export default router;
