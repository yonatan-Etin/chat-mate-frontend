import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import router from "@/App/router";
import { authModel } from "@/modules/auth/models/authModel";
import { TOKEN_STORAGE_KEY } from "@/modules/auth/utils/const";

const App = () => {
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === TOKEN_STORAGE_KEY && event.newValue === null) {
        authModel.logout();
      }
    };
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage)
    };
  }, []);

  return <RouterProvider router={router} />;
};

export default App;
