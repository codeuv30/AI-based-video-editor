import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        loading: false,
        successMessage: null,
        errors: null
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
        }
    }
});

export const { setErrors, setUser, setSuccessMessage, setLoading } = authSlice.actions;
export default authSlice.reducer;