import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        errors: null
    },
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
        },
        setErrors: (state, action) => {
            state.errors = action.payload;
        }
    }
});

export const { setErrors, setUser } = authSlice.actions;
export default authSlice.reducer;