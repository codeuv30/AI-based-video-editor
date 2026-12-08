import { createBrowserRouter } from "react-router";
import LandingLayout from "../features/landing/layout/LandingLayout";
import LandingPage from "../features/landing/pages/LandingPage";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <LandingLayout />,
        children: [
            {
                path: "",
                element: <LandingPage />
            }
        ]
    }
]);