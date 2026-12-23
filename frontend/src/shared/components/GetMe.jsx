import React, { useEffect } from "react";
import useAuth from "../../features/auth/hooks/useAuth";

const GetMe = () => {
  const { getMe } = useAuth();

  useEffect(() => {
    const result = getMe();
  }, []);
};

export default GetMe;
