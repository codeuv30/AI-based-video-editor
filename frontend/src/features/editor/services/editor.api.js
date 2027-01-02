import axios from "axios";
import { setErrors, setLoading, setSuccessMessage } from "../state/editor.slice";
import { setSelectedProject } from "../../dashboard/state/project.slice";

const BASE_URL = import.meta.env.VITE_BACKEND_URL + "/api/v1/projects";

const editorApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// Shared loading, error and selectedProject handling for every request.
const handleRequest = async (dispatch, request, { updateProject = true } = {}) => {
  try {
    dispatch(setLoading(true));
    dispatch(setErrors(null));
    dispatch(setSuccessMessage(null));

    const response = await request();

    if (updateProject && response.data.project) dispatch(setSelectedProject(response.data.project));
    if (response.data.message) dispatch(setSuccessMessage(response.data.message));

    return response.data;
  } catch (error) {
    const data = error.response?.data;
    const hasDetails = data?.errors && Object.keys(data.errors).length > 0;
    dispatch(setErrors(hasDetails ? data.errors : { common: data?.message ?? error.message }));
  } finally {
    dispatch(setLoading(false));
  }
};

const clipsUrl = (projectId, trackId) => `/${projectId}/tracks/${trackId}/clips`;

export const handleGetProject = (projectId, dispatch) =>
  handleRequest(dispatch, () => editorApi.get(`/${projectId}`));

export const handleUploadAsset = (projectId, file, dispatch) =>
  handleRequest(dispatch, () => {
    const form = new FormData();
    form.append("file", file);
    return editorApi.post(`/${projectId}/assets`, form);
  });

export const handleDeleteAsset = (projectId, assetId, dispatch) =>
  handleRequest(dispatch, () => editorApi.delete(`/${projectId}/assets/${assetId}`));

export const handleCreateClip = (projectId, trackId, body, dispatch) =>
  handleRequest(dispatch, () => editorApi.post(clipsUrl(projectId, trackId), body));

export const handleUpdateClip = (projectId, trackId, clipId, body, dispatch, options) =>
  handleRequest(dispatch, () => editorApi.patch(`${clipsUrl(projectId, trackId)}/${clipId}`, body), options);

// Ripple delete: the server shifts the later clips.
export const handleDeleteClip = (projectId, trackId, clipId, dispatch) =>
  handleRequest(dispatch, () => editorApi.delete(`${clipsUrl(projectId, trackId)}/${clipId}`));