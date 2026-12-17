import { RouterProvider } from "react-router-dom";
import router from "@/App/router";
import AuthSessionGuard from "@/App/authSessionGuard";

const App = () => (
  <AuthSessionGuard>
    <RouterProvider router={router} />
  </AuthSessionGuard>
);

export default App;
