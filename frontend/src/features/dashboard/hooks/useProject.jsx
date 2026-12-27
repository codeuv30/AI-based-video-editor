import React, { useCallback, useEffect } from "react";
import {
  handleCreateProject,
  handleDeleteProject,
  handleGetAllProjects,
  handleGetProjectById,
  handleUpdateProject,
} from "../service/project.api";
import { useDispatch } from "react-redux";
import { setErrors, setSuccessMessage } from "../state/project.slice";

const useProject = () => {
  const dispatch = useDispatch();

  const reset = useCallback(() => {
    dispatch(setErrors(null));
    dispatch(setSuccessMessage(null));
  }, [dispatch]);

  useEffect(() => reset, [reset]);

  return {
    createProject: (body) => handleCreateProject(body, dispatch),
    getAllProjects: () => handleGetAllProjects(dispatch),
    getProjectById: (projectId) => handleGetProjectById(projectId, dispatch),
    updateProject: (body, projectId) =>
      handleUpdateProject(body, projectId, dispatch),
    deleteProject: (projectId) => handleDeleteProject(projectId, dispatch),
  };
};

export default useProject;
