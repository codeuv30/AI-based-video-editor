import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_URL + "/api/v1/users";

const authApi = axios.create({
  baseURL,
  withCredentials: true,
});

const handleRegister = async ({ username, email, password, dispatch }) => {
  try {
    const response = await authApi.post("/register", {
      username,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log(error.response?.data);
    } else {
      throw error;
    }
  }
};
