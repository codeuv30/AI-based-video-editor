import axios from "axios";
import { setErrors, setSuccessMessage } from "../slice/auth.slice";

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
  }
};
