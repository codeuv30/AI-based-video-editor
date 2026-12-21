import axios from "axios";
import { setErrors, setLoading, setSuccessMessage } from "../slice/auth.slice";

const baseURL = import.meta.env.VITE_BACKEND_URL + "/api/v1/users";

const authApi = axios.create({
  baseURL,
  withCredentials: true,
});

export const handleRegister = async ({
  username,
  email,
  password,
  dispatch,
}) => {
  try {
    dispatch(setLoading(true));

    const response = await authApi.post("/register", {
      username,
      email,
      password,
    });
    dispatch(setSuccessMessage(response.data.message));
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      dispatch(setErrors(error.response?.data));
      return error;
    } else {
      return error;
    }
  } finally {
    dispatch(setLoading(false));
  }
};

export const handleLogin = async ({ emailOrUsername, password, dispatch }) => {
  console.log(emailOrUsername, password)
  try {
    dispatch(setLoading(true));
    const body = {
      emailOrUsername,
      password,
    };

    const response = await authApi.post("/login", body);
    dispatch(setSuccessMessage(response.data.message));
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      dispatch(setErrors(error.response?.data));
      return error;
    } else {
      return error;
    }
  } finally {
    dispatch(setLoading(false));
  }
};
