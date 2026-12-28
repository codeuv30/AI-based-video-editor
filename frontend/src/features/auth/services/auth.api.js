import axios from "axios";
import {
  setErrors,
  setGetMeLoading,
  setLoading,
  setSuccessMessage,
  setUser,
} from "../slice/auth.slice";
import toFieldErrors from "./toFieldErrors";

const backendUrl = import.meta.env.VITE_BACKEND_URL ?? "";

const authApi = axios.create({
  baseURL: `${backendUrl}/api/v1/users`,
  withCredentials: true,
  timeout: 15000,
});

/** Posts to an auth endpoint and mirrors the outcome into the store. */
const submit = async (path, method, body, fallbackMessage, dispatch) => {
  try {
    dispatch(setLoading(true));
    const { data } = await authApi[method](path, body);
    const user = data?.user ?? data?.data?.user;
    if (user) dispatch(setUser(user));
    dispatch(setSuccessMessage(data?.message || fallbackMessage));
    return true;
  } catch (error) {
    dispatch(setErrors(toFieldErrors(error)));
    return false;
  } finally {
    dispatch(setLoading(false));
  }
};

export const handleRegister = ({ username, email, password, dispatch }) =>
  submit(
    "/register",
    'post',
    { username, email, password },
    "Account created.",
    dispatch,
  );

export const handleLogin = ({ emailOrUsername, password, dispatch }) =>
  submit("/login", 'post', { emailOrUsername, password }, "Signed in.", dispatch);

export const handleGetMe = async ({ dispatch }) => {
  try {
    dispatch(setGetMeLoading(true));
    const response = await authApi.get("/me");
    dispatch(setUser(response.data.user));
    return true;
  } catch (error) {
    return false;
  } finally {
    dispatch(setGetMeLoading(false));
  }
}

export const handleLogout = ({ dispatch}) => submit("/logout", 'get', null, "Logged Out.", dispatch);