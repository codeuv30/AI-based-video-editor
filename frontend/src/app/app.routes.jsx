import { createBrowserRouter } from "react-router";
import LandingLayout from "../features/landing/layout/LandingLayout";
import LandingPage from "../features/landing/pages/LandingPage";
import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/Login";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <LandingLayout />,
        children: [
            {
                path: "",
                element: <LandingPage />
            },
            {
                path: "register",
                element: <Register />
            },
            {
                path: "login",
                element: <Login />
            }
        ]
    },
]);