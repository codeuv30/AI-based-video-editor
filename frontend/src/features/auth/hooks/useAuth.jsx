import React from "react";
import { useDispatch } from "react-redux";
import { handleLogin, handleRegister } from "../services/auth.api";

const useAuth = () => {
  const dispatch = useDispatch();

  const register = async ({ username, email, password }) => {
    const result = await handleRegister({ username, email, password, dispatch});
    return result.message;
  };

  const login = async ({ emailOrUsername, password }) => {
    const result = await handleLogin({ emailOrUsername, password, dispatch});
    return result.message;
  };

  return { register, login }
};

export default useAuth;
