import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/slice/auth.slice"
import projectReducer from "../features/dashboard/state/project.slice"
import editorReducer from "../features/editor/state/editor.slice"

export const store = configureStore({
    reducer: { auth: authReducer, project: projectReducer, editor: editorReducer }
});