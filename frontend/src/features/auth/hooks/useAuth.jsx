import React from "react";
import { useDispatch } from "react-redux";
import { handleRegister } from "../services/auth.api";

const useAuth = () => {
  const dispatch = useDispatch();

  const register = ({ username, email, password }) => {
    const result = handleRegister({ username, email, password, dispatch});
    return result.message;
  };

  return { register }
};

export default useAuth;
