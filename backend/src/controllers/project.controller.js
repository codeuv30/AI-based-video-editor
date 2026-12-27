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
import { formatZodErrors } from "../utils/validation.util.js";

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
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formatZodErrors(result.error.issues),
      });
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
      errors: {
        common: "An unexpected error occurred. Please try again later.",
      },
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
      errors: {
        common: "An unexpected error occurred. Please try again later.",
      },
    });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const userId = req.user.id;
    const projectId = req.params.projectId;

    const project = await fetchProjectById(userId, projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found!",
        errors: { common: "No project found with this ID." },
      });
    }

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
      errors: {
        common: "An unexpected error occurred. Please try again later.",
      },
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    const editableFields = ["name", "resolution", "fps", "aspectRatio"];

    const hasEditableField = editableFields.some(
      (field) => req.body?.[field] !== undefined,
    );

    if (!hasEditableField) {
      return res.status(400).json({
        success: false,
        message: "No fields provided for update",
        errors: { common: "Provide at least one field to update." },
      });
    }

    const name = req.body?.name;
    const resolution = req.body?.resolution;
    const fps = req.body?.fps;
    const aspectRatio = req.body?.aspectRatio;

    const projectId = req.params.projectId;
    const userId = req.user.id;

    const project = await fetchProjectById(userId, projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found!",
        errors: {
          common: "The requested project does not exist or is not accessible.",
        },
      });
    }

    const updationList = {};

    if (name !== undefined) {
      const nameResult = nameValidator.safeParse({ name });

      if (!nameResult.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: formatZodErrors(nameResult.error.issues),
        });
      }

      updationList["name"] = name;
    }

    if (resolution !== undefined) {
      const resolutionResult = resolutionValidator.safeParse({ resolution });

      if (!resolutionResult.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: formatZodErrors(resolutionResult.error.issues),
        });
      }

      if (aspectRatio !== undefined) {
        const result = aspectRatioValidator.safeParse({ aspectRatio });

        if (!result.success) {
          return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: formatZodErrors(result.error.issues),
          });
        }

        updationList["resolution"] = getResolution(aspectRatio, resolution);
      } else {
        updationList["resolution"] = getResolution(
          project.aspectRatio,
          resolution,
        );
      }
    }

    if (fps !== undefined) {
      const fpsResult = fpsValidator.safeParse({ fps });

      if (!fpsResult.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: formatZodErrors(fpsResult.error.issues),
        });
      }

      updationList["fps"] = fps;
    }

    if (aspectRatio !== undefined) {
      const aspectRatioResult = aspectRatioValidator.safeParse({ aspectRatio });

      if (!aspectRatioResult.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: formatZodErrors(aspectRatioResult.error.issues),
        });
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
      errors: {
        common: "An unexpected error occurred. Please try again later.",
      },
    });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const userId = req.user.id;

    const project = await fetchProjectById(userId, projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found!",
        errors: {
          common: "The requested project does not exist or is not accessible.",
        },
      });
    }

    await project.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Project Deleted!",
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      errors: {
        common: "An unexpected error occurred. Please try again later.",
      },
    });
  }
};
