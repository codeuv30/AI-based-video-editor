import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import LandingPage from "../features/landing/pages/LandingPage";
import NotFound from "../shared/components/NotFound";
import PrivateRoute from "../shared/components/PrivateRoute";
import EditorLayout from "../features/editor/EditorLayout";

const Login = lazy(() => import("../features/auth/pages/Login"));
const Register = lazy(() => import("../features/auth/pages/Register"));

const AppRoutes = () => (
  <Suspense fallback={<div className="route-loading" role="status">Loading…</div>}>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<PrivateRoute><Login /></PrivateRoute>} />
      <Route path="/register" element={<PrivateRoute><Register /></PrivateRoute>} />
      <Route path="/editor" element={<EditorLayout />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
