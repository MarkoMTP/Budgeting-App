import { createBrowserRouter } from "react-router";
import LoginPage from "../pages/LoginPage";
import App from "../pages/App";
import RegisterPage from "../pages/RegisterPage";
import ProtectedRoute from "./ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/register",
    element: <RegisterPage />,
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/home",
        element: <App />,
      },
    ],
  },
]);
