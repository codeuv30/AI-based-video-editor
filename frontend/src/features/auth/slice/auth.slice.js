import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    successMessage: null,
    errors: null,
    getMeLoading: true
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setSuccessMessage: (state, action) => {
      state.successMessage = action.payload;
    },
    setErrors: (state, action) => {
      state.errors = action.payload;
    },
    setGetMeLoading: (state, action) => {
      state.getMeLoading = action.payload;
    }
  },
});

export const { setErrors, setUser, setSuccessMessage, setLoading, setGetMeLoading } = authSlice.actions;
export default authSlice.reducer;
