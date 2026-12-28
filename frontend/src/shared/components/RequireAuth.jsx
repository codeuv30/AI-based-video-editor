import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router";
import useAuth from "../../features/auth/hooks/useAuth";

/** Waits for the session check before deciding, so a refresh doesn't bounce you to /login. */
const RequireAuth = ({ children }) => {
  const user = useSelector((state) => state.auth.user);
  const loading = useSelector((state) => state.auth.getMeLoading);

  if (loading) {
    return (
      <>
        <div className="route-loading" role="status">
          Loading…
        </div>
      </>
    );
  }

  if (!loading && user) return children;

  return <Navigate to="/login" replace />;
};

export default RequireAuth;
