import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import LandingPage from "../features/landing/pages/LandingPage";
import NotFound from "../shared/components/NotFound";
import PrivateRoute from "../shared/components/PrivateRoute";
import RequireAuth from "../shared/components/RequireAuth";
import DashboardLayout from "../features/dashboard/DashboardLayout";
import EditorLayout from "../features/editor/EditorLayout";

const Login = lazy(() => import("../features/auth/pages/Login"));
const Register = lazy(() => import("../features/auth/pages/Register"));
const Dashboard = lazy(() => import("../features/dashboard/pages/Dashboard"));

const AppRoutes = () => (
  <Suspense fallback={<div className="route-loading" role="status">Loading…</div>}>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<PrivateRoute><Login /></PrivateRoute>} />
      <Route path="/register" element={<PrivateRoute><Register /></PrivateRoute>} />
      <Route path="/dashboard" element={<RequireAuth><DashboardLayout /></RequireAuth>}>
        <Route index element={<Dashboard />} />
        <Route path="projects" element={<Dashboard view="all" />} />
        <Route path="recent" element={<Dashboard view="recent" />} />
      </Route>
      <Route path="/editor" element={<EditorLayout />} />
      <Route path="/editor/:projectId" element={<EditorLayout />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;