import { createBrowserRouter, Navigate } from "react-router-dom";
import ChatPage from "../modules/chat/components/ChatPage";
import LoginPage from "../modules/auth/components/LoginPage";
import { AuthRoutes } from "../modules/auth/types/authRoutes";
import ProtectedRoute from "./ProtectedRoute";

const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [{ path: AuthRoutes.Chat, element: <ChatPage /> }],
  },
  { path: AuthRoutes.Login, element: <LoginPage /> },
  {
    path: "*",
    element: <Navigate to={AuthRoutes.Login} replace />,
  },
]);

export default router;
