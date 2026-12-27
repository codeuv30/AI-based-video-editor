import projectModel from "../schema/project.schema.js";
import {
  aspectRatioValidator,
  fpsValidator,
  nameValidator,
  projectValidator,
  resolutionValidator,
} from "../validators/project.validator.js";
import { getResolution } from "../utils/video.util.js";
import { fetchProjectById } from "../dao/project.dao.js";

export const createProject = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing",
        errors: { common: "Request body is missing" },
      });
    }

    const result = projectValidator.safeParse(req.body);

    if (!result.success) {
      const errors = {};
      result.error.issues.forEach(
        (issue) => (errors[issue.path[0]] = issue.message),
      );
      return res
        .status(400)
        .json({ success: false, message: "Validation failed", errors });
    }

    const projectConfig = result.data;
    const userId = req.user.id;
    const resolution = getResolution(
      projectConfig.aspectRatio,
      projectConfig.resolution,
    );

    const project = await projectModel.create({
      name: projectConfig.name,
      userId,
      resolution,
      fps: projectConfig.fps,
      aspectRatio: projectConfig.aspectRatio,
    });

    return res.status(200).json({
      success: true,
      message: "Project created!",
      project,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error!",
    });
  }
};

export const getAllProjects = async (req, res) => {
  try {
    const userId = req.user.id;
    const projects = await projectModel.find({ userId });

    return res.status(200).json({
      success: true,
      message: "Projects fetched!",
      projects,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error!",
    });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const userId = req.user.id;
    const projectId = req.params.projectId;

    const project = await fetchProjectById(userId, projectId);

    return res.status(200).json({
      success: true,
      message: "Project fetched!",
      project,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error!",
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing",
        errors: { common: "Request body is missing" },
      });
    }

    const name = req.body?.name;
    const resolution = req.body?.resolution;
    const fps = req.body?.fps;
    const aspectRatio = req.body?.aspectRatio;

    if (!name && !resolution && !fps && !aspectRatio) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing",
      });
    }

    const projectId = req.params.projectId;
    const userId = req.user.id;

    const project = await fetchProjectById(userId, projectId);

    if (!project) {
      return res.status(401).json({
        success: false,
        message: "You do not own permission to edit this project",
      });
    }

    const updationList = {};

    if (name) {
      const nameResult = nameValidator.safeParse({ name });

      if (!nameResult.success) {
        const errors = {};
        nameResult.error.issues.forEach(
          (issue) => (errors[issue.path[0]] = issue.message),
        );
        return res
          .status(400)
          .json({ success: false, message: "Validation failed", errors });
      }

      updationList["name"] = name;
    }

    if (resolution) {
      const resolutionResult = resolutionValidator.safeParse({ resolution });

      if (!resolutionResult.success) {
        const errors = {};
        resolutionResult.error.issues.forEach(
          (issue) => (errors[issue.path[0]] = issue.message),
        );
        return res
          .status(400)
          .json({ success: false, message: "Validation failed", errors });
      }

      if (aspectRatio) {
        const result = aspectRatioValidator.safeParse({ aspectRatio });

        if (!result.success) {
          const errors = {};
          result.error.issues.forEach(
            (issue) => (errors[issue.path[0]] = issue.message),
          );
          return res
            .status(400)
            .json({ success: false, message: "Validation failed", errors });
        }

        updationList["resolution"] = getResolution(aspectRatio, resolution);
      } else {
        updationList["resolution"] = getResolution(
          project.aspectRatio,
          resolution,
        );
      }
    }

    if (fps) {
      const fpsResult = fpsValidator.safeParse({ fps });

      if (!fpsResult.success) {
        const errors = {};
        fpsResult.error.issues.forEach(
          (issue) => (errors[issue.path[0]] = issue.message),
        );
        return res
          .status(400)
          .json({ success: false, message: "Validation failed", errors });
      }

      updationList["fps"] = fps;
    }

    if (aspectRatio) {
      const aspectRatioResult = aspectRatioValidator.safeParse({ aspectRatio });

      if (!aspectRatioResult.success) {
        const errors = {};
        aspectRatioResult.error.issues.forEach(
          (issue) => (errors[issue.path[0]] = issue.message),
        );
        return res
          .status(400)
          .json({ success: false, message: "Validation failed", errors });
      }

      updationList["aspectRatio"] = aspectRatio;
    }

    for (const key in updationList) {
      project[key] = updationList[key];
    }

    await project.save();

    return res.status(200).json({
      success: true,
      message: "Project updated!",
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error!",
    });
  }
};

export const deleteProject = async (req, res) => {
  try {

    const projectId = req.params.projectId;
    const userId = req.user.id;

    const project = await fetchProjectById(userId, projectId);

    if(!project) {
      return res.status(400).json({
        success: false,
        message: "Project not found!"
      });
    }

    await project.deleteOne();

    return res.status(200).json({
      success: false,
      message: "Project Deleted!"
    })

  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error!",
    });
  }
};
