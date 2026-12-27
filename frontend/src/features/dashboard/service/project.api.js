import axios from "axios";
import {
  setErrors,
  setLoading,
  setProjects,
  setSelectedProject,
  setSuccessMessage,
} from "../state/project.slice";

const BASE_URL = import.meta.env.VITE_BACKEND_URL + "/api/v1/projects";

const projectApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const handleCreateProject = async (body, dispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await projectApi.post("/", body);

    dispatch(setSelectedProject(response.data.project));

    return response.data;
  } catch (error) {
    dispatch(setErrors(error.response.data.errors));
  } finally {
    dispatch(setLoading(false));
  }
};

export const handleGetAllProjects = async (dispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await projectApi.get("/");

    dispatch(setProjects(response.data.projects));

    return response.data;
  } catch (error) {
    dispatch(setErrors(error.response.data.errors));
  } finally {
    dispatch(setLoading(false));
  }
};

export const handleGetProjectById = async (projectId, dispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await projectApi.get(`/${projectId}`);

    dispatch(setSelectedProject(response.data.project));

    return response.data;
  } catch (error) {
    dispatch(setErrors(error.response.data.errors));
  } finally {
    dispatch(setLoading(false));
  }
};

export const handleUpdateProject = async (body, projectId, dispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await projectApi.patch(`/${projectId}`, body);

    dispatch(setSelectedProject(response.data.project));

    return response.data;
  } catch (error) {
    dispatch(setErrors(error.response.data.errors));
  } finally {
    dispatch(setLoading(false));
  }
};

export const handleDeleteProject = async (projectId, dispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await projectApi.delete(`/${projectId}`);

    return response.data;
  } catch (error) {
    dispatch(setErrors(error.response.data.errors));
  } finally {
    dispatch(setLoading(false));
  }
};