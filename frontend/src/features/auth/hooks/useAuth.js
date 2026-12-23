import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { handleLogin, handleRegister } from "../services/auth.api";
import { setErrors, setSuccessMessage } from "../slice/auth.slice";

/** Auth state and actions for the sign-in and sign-up forms. */
const useAuth = () => {
  const dispatch = useDispatch();
  const errors = useSelector((state) => state.auth.errors) ?? {};
  const success = useSelector((state) => state.auth.successMessage);
  const loading = useSelector((state) => state.auth.loading);

  const reset = useCallback(() => {
    dispatch(setErrors(null));
    dispatch(setSuccessMessage(null));
  }, [dispatch]);

  // Messages belong to one visit of one form; never carry them across pages.
  useEffect(() => reset, [reset]);

  return {
    errors,
    success,
    loading,
    reset,
    setFieldErrors: (value) => dispatch(setErrors(value)),
    login: (values) => handleLogin({ ...values, dispatch }),
    register: (values) => handleRegister({ ...values, dispatch }),
  };
};

export default useAuth;
