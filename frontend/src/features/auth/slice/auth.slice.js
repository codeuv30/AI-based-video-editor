import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        setSuccessMessage: null,
        errors: null
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
        },
        setSuccessMessage: (state, action) => {
            state.setSuccessMessage = action.payload;
        },
        setErrors: (state, action) => {
            state.errors = action.payload;
        }
    }
});

export const { setErrors, setUser, setSuccessMessage } = authSlice.actions;
export default authSlice.reducer;