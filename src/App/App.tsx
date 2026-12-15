import { RouterProvider } from "react-router-dom";
import router from "@/App/router";
import SessionTabGuard from "@/App/SessionTabGuard";

const App = () => (
  <SessionTabGuard>
    <RouterProvider router={router} />
  </SessionTabGuard>
);

export default App;
