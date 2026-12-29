import projectModel from "../schema/project.schema.js";
import {
  aspectRatioValidator,
  createClipValidator,
  fpsValidator,
  nameValidator,
  projectValidator,
  resolutionValidator,
  textClipEditableFields,
  updateClipValidator,
} from "../validators/project.validator.js";
import { getResolution } from "../utils/video.util.js";
import { fetchProjectById } from "../dao/project.dao.js";
import { formatZodErrors } from "../utils/validation.util.js";
import { uploadAssetService } from "../services/upload.service.js";
import { getAssetType } from "../utils/project.util.js";
import cloudinary from "../config/cloudinary.config.js";
import mongoose from "mongoose";
import clipSchema from "../schema/clip.schema.js";
import { formatError } from "zod";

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

export const uploadAsset = async (req, res) => {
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

    const result = await uploadAssetService(req.file.buffer);
    const assetType = getAssetType(result);

    let metadata;

    if (assetType === "video") {
      metadata = {
        originalName: req.file.originalname,
        type: assetType,
        fileUrl: result.secure_url,
        publicId: result.public_id,
        mimeType: req.file.mimetype,
        fileSize: result.bytes,
        duration: result.duration,
        sourceFps: result.frame_rate,
        width: result.width,
        height: result.height,
      };
    }

    if (assetType === "audio") {
      metadata = {
        originalName: req.file.originalname,
        type: assetType,
        fileUrl: result.secure_url,
        publicId: result.public_id,
        mimeType: req.file.mimetype,
        fileSize: result.bytes,
        duration: result.duration,
      };
    }

    if (assetType === "image") {
      metadata = {
        originalName: req.file.originalname,
        type: assetType,
        fileUrl: result.secure_url,
        publicId: result.public_id,
        mimeType: req.file.mimetype,
        fileSize: result.bytes,
        width: result.width,
        height: result.height,
      };
    }

    project.assets.push(metadata);
    await project.save();

    return res.status(200).json({
      success: true,
      message: "Asset Added!",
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

export const deleteAsset = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const assetId = req.params.assetId;
    const userId = req.user.id;
    let isUsedAsset = false;
    let trackUsed;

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

    project.tracks.forEach((track) => {
      track.clips.forEach((clip) => {
        if (clip.assetId.toString() === assetId) {
          isUsedAsset = true;
          trackUsed = track.type;
        }
      });
    });

    if (isUsedAsset) {
      return res.status(400).json({
        success: false,
        message: `Please remove this asset from ${trackUsed} track to delete this asset.`,
      });
    }

    const index = project.assets.findIndex(
      (asset) => asset._id.toString() === assetId,
    );

    if (index === -1) {
      return res.status(400).json({
        success: false,
        message: "Asset not found!",
        errors: {
          common: "The requested asset does not exist.",
        },
      });
    }

    await cloudinary.uploader.destroy(project.assets[index].publicId);

    project.assets.splice(index, 1);
    await project.save();

    return res.status(200).json({
      success: true,
      message: "Asset Deleted!",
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

export const createClip = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const trackId = req.params.trackId;
    const userId = req.user.id;

    // 1. Validate clip data
    const validation = createClipValidator.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid clip data!",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const clipData = validation.data;

    // 2. Fetch project belonging to the user
    const project = await fetchProjectById(userId, projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found!",
        errors: {
          common: "The requested project does not exist.",
        },
      });
    }

    // 3. Validate track ID
    if (!mongoose.Types.ObjectId.isValid(trackId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Track ID!",
        errors: {
          trackId: "Please provide a valid Track ID.",
        },
      });
    }

    // 4. Find track inside the project
    const track = project.tracks.id(trackId);

    if (!track) {
      return res.status(404).json({
        success: false,
        message: "Track not found!",
        errors: {
          trackId: "The requested track does not exist.",
        },
      });
    }

    // 5. Handle text clips
    if (clipData.kind === "text") {
      if (track.type !== "text") {
        return res.status(400).json({
          success: false,
          message: "Invalid track for text clip!",
          errors: {
            track: "Text clips can only be added to text tracks.",
          },
        });
      }
    }

    // 6. Handle media clips
    if (clipData.kind === "media") {
      // Find embedded asset using its subdocument ID
      const asset = project.assets.id(clipData.assetId);

      if (!asset) {
        return res.status(404).json({
          success: false,
          message: "Asset not found!",
          errors: {
            assetId: "The requested asset does not exist in this project.",
          },
        });
      }

      // Check whether asset type matches track type
      const compatibleTrackTypes = {
        video: "video",
        audio: "audio",
        image: "graphics",
      };

      if (compatibleTrackTypes[asset.type] !== track.type) {
        return res.status(400).json({
          success: false,
          message: "Invalid track for this asset!",
          errors: {
            track: `A ${asset.type} asset cannot be added to a ${track.type} track.`,
          },
        });
      }

      // IMAGE
      if (asset.type === "image") {
        if (!clipData.duration) {
          return res.status(400).json({
            success: false,
            message: "Image duration is required!",
            errors: {
              duration: "Please provide how long the image should appear.",
            },
          });
        }

        if (!clipData.transform) {
          return res.status(400).json({
            success: false,
            message: "Image transform is required!",
            errors: {
              transform: "Image position and dimensions are required.",
            },
          });
        }
      }

      // VIDEO
      if (asset.type === "video") {
        if (!clipData.transform) {
          return res.status(400).json({
            success: false,
            message: "Video transform is required!",
            errors: {
              transform: "Video position and dimensions are required.",
            },
          });
        }
      }

      // VIDEO AND AUDIO
      if (asset.type === "video" || asset.type === "audio") {
        if (clipData.sourceEnd === undefined) {
          return res.status(400).json({
            success: false,
            message: "Source End is required!",
            errors: {
              sourceEnd: "Please provide the ending point of the source media.",
            },
          });
        }

        // Ensure sourceEnd does not exceed original media duration
        if (
          typeof asset.duration === "number" &&
          clipData.sourceEnd > asset.duration
        ) {
          return res.status(400).json({
            success: false,
            message: "Invalid source range!",
            errors: {
              sourceEnd:
                "Source End cannot exceed the original asset duration.",
            },
          });
        }

        // Calculate final timeline duration
        clipData.duration =
          (clipData.sourceEnd - clipData.sourceStart) / clipData.playbackRate;
      }

      // Audio does not require visual transform
    }

    // 7. Add clip to track
    track.clips.push(clipData);

    // 8. Update project duration
    const createdClip = track.clips[track.clips.length - 1];

    const clipEnd = createdClip.timelineStart + createdClip.duration;

    project.duration = Math.max(project.duration, clipEnd);

    // 9. Save project
    await project.save();

    return res.status(201).json({
      success: true,
      message: "Clip created successfully!",
      data: {
        clip: createdClip,
      },
    });
  } catch (error) {
    console.error("Create Clip Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error!",
      errors: {
        common: error.message,
      },
    });
  }
};

export const updateClip = async (req, res) => {
  try {
    const { projectId, trackId, clipId } = req.params;
    const userId = req.user.id;

    // -----------------------------------------
    // 1. Validate request body
    // -----------------------------------------

    const validation = updateClipValidator.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid clip update data!",
        errors: formatZodErrors(validation.error.issues),
      });
    }

    const updates = validation.data;

    // -----------------------------------------
    // 2. Validate IDs
    // -----------------------------------------

    if (!mongoose.Types.ObjectId.isValid(trackId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Track ID!",
        errors: {
          trackId: "Please provide a valid Track ID.",
        },
      });
    }

    if (!mongoose.Types.ObjectId.isValid(clipId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Clip ID!",
        errors: {
          clipId: "Please provide a valid Clip ID.",
        },
      });
    }

    // -----------------------------------------
    // 3. Fetch project
    // -----------------------------------------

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

    // -----------------------------------------
    // 4. Find track
    // -----------------------------------------

    const track = project.tracks.id(trackId);

    if (!track) {
      return res.status(404).json({
        success: false,
        message: "Track not found!",
        errors: {
          trackId: "The requested track does not exist.",
        },
      });
    }

    // -----------------------------------------
    // 5. Find clip
    // -----------------------------------------

    const clip = track.clips.id(clipId);

    if (!clip) {
      return res.status(404).json({
        success: false,
        message: "Clip not found!",
        errors: {
          clipId: "The requested clip does not exist in this track.",
        },
      });
    }

    // -----------------------------------------
    // 6. Determine editable fields
    // -----------------------------------------

    let editableFields = [];

    let asset = null;

    if (clip.kind === "text") {
      if (track.type !== "text") {
        return res.status(400).json({
          success: false,
          message: "Invalid track for text clip!",
          errors: {
            track: "Text clips can only belong to text tracks.",
          },
        });
      }

      editableFields = textClipEditableFields;
    } else if (clip.kind === "media") {
      // Find the original embedded asset
      asset = project.assets.id(clip.assetId);

      if (!asset) {
        return res.status(404).json({
          success: false,
          message: "Asset not found!",
          errors: {
            assetId:
              "The original asset associated with this clip was not found.",
          },
        });
      }

      const compatibleTrackTypes = {
        video: "video",
        audio: "audio",
        image: "graphics",
      };

      if (compatibleTrackTypes[asset.type] !== track.type) {
        return res.status(400).json({
          success: false,
          message: "Invalid track for this asset!",
          errors: {
            track: `A ${asset.type} asset cannot belong to a ${track.type} track.`,
          },
        });
      }

      // Select editable fields based on actual asset type
      switch (asset.type) {
        case "image":
          editableFields = imageClipEditableFields;
          break;

        case "video":
          editableFields = videoClipEditableFields;
          break;

        case "audio":
          editableFields = audioClipEditableFields;
          break;

        default:
          return res.status(400).json({
            success: false,
            message: "Unsupported asset type!",
            errors: {
              assetType: "This asset type cannot be edited.",
            },
          });
      }
    } else {
      return res.status(400).json({
        success: false,
        message: "Unsupported clip kind!",
        errors: {
          kind: "This clip kind cannot be edited.",
        },
      });
    }

    // -----------------------------------------
    // 7. Check whether requested fields
    //    are editable for this clip type
    // -----------------------------------------

    const invalidFields = Object.keys(updates).filter(
      (field) => !editableFields.includes(field),
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Some fields cannot be updated!",
        errors: {
          fields: `These fields are not editable for this clip type: ${invalidFields.join(", ")}.`,
        },
      });
    }

    // -----------------------------------------
    // 8. Validate visual transform
    // -----------------------------------------

    const needsTransform =
      clip.kind === "text" ||
      asset?.type === "image" ||
      asset?.type === "video";

    if (needsTransform) {
      const currentTransform =
        clip.transform?.toObject?.() ?? clip.transform ?? {};

      const nextTransform = {
        ...currentTransform,
        ...(updates.transform ?? {}),
      };

      if (
        !Number.isFinite(nextTransform.width) ||
        nextTransform.width <= 0 ||
        !Number.isFinite(nextTransform.height) ||
        nextTransform.height <= 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid clip transform!",
          errors: {
            transform: "A visual clip must have a valid width and height.",
          },
        });
      }
    }

    // -----------------------------------------
    // 9. Validate image and text duration
    // -----------------------------------------

    if (clip.kind === "text" || asset?.type === "image") {
      const nextDuration = updates.duration ?? clip.duration;

      if (!Number.isFinite(nextDuration) || nextDuration <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid clip duration!",
          errors: {
            duration: "Clip duration must be greater than zero.",
          },
        });
      }
    }

    // -----------------------------------------
    // 10. Validate and calculate video/audio
    //     duration using the source range
    // -----------------------------------------

    let calculatedDuration;

    if (asset?.type === "video" || asset?.type === "audio") {
      const sourceStart = updates.sourceStart ?? clip.sourceStart ?? 0;

      const sourceEnd = updates.sourceEnd ?? clip.sourceEnd;

      const playbackRate = updates.playbackRate ?? clip.playbackRate ?? 1;

      if (
        !Number.isFinite(sourceStart) ||
        sourceStart < 0 ||
        !Number.isFinite(sourceEnd) ||
        sourceEnd <= sourceStart
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid source range!",
          errors: {
            sourceEnd: "Source End must be greater than Source Start.",
          },
        });
      }

      if (
        !Number.isFinite(playbackRate) ||
        playbackRate < 0.1 ||
        playbackRate > 16
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid playback rate!",
          errors: {
            playbackRate: "Playback rate must be between 0.1 and 16.",
          },
        });
      }

      // Source range cannot exceed original asset duration
      if (typeof asset.duration === "number" && sourceEnd > asset.duration) {
        return res.status(400).json({
          success: false,
          message: "Invalid source range!",
          errors: {
            sourceEnd: "Source End cannot exceed the original asset duration.",
          },
        });
      }

      calculatedDuration = (sourceEnd - sourceStart) / playbackRate;
    }

    // -----------------------------------------
    // 11. Apply nested object updates
    // -----------------------------------------

    const nestedFields = ["style", "transform", "background"];

    nestedFields.forEach((field) => {
      if (updates[field] !== undefined) {
        Object.entries(updates[field]).forEach(([key, value]) => {
          // Update only the provided nested property.
          clip.set(`${field}.${key}`, value);
        });
      }
    });

    // -----------------------------------------
    // 12. Apply normal field updates
    // -----------------------------------------

    const normalFields = [
      "content",
      "timelineStart",
      "duration",
      "sourceStart",
      "sourceEnd",
      "playbackRate",
    ];

    normalFields.forEach((field) => {
      if (updates[field] !== undefined) {
        clip.set(field, updates[field]);
      }
    });

    // -----------------------------------------
    // 13. Set calculated duration
    //     for video and audio clips
    // -----------------------------------------

    if (calculatedDuration !== undefined) {
      clip.duration = calculatedDuration;
    }

    // -----------------------------------------
    // 14. Recalculate entire project duration
    // -----------------------------------------

    let projectDuration = 0;

    for (const currentTrack of project.tracks) {
      for (const currentClip of currentTrack.clips) {
        const clipEnd = currentClip.timelineStart + currentClip.duration;

        if (clipEnd > projectDuration) {
          projectDuration = clipEnd;
        }
      }
    }

    project.duration = projectDuration;

    // -----------------------------------------
    // 15. Save project
    // -----------------------------------------

    await project.save();

    return res.status(200).json({
      success: true,
      message: "Clip updated successfully!",
      data: {
        clip,
        projectDuration: project.duration,
      },
    });
  } catch (error) {
    console.error("Update Clip Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error!",
      errors: {
        common: "An unexpected error occurred. Please try again later.",
      },
    });
  }
};

export const deleteClip = async (req, res) => {
  try {
    const { projectId, trackId, clipId } = req.params;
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

    // -----------------------------------------
    // 4. Find track
    // -----------------------------------------

    const track = project.tracks.id(trackId);

    if (!track) {
      return res.status(404).json({
        success: false,
        message: "Track not found!",
        errors: {
          trackId: "The requested track does not exist.",
        },
      });
    }

    // -----------------------------------------
    // 5. Find clip
    // -----------------------------------------

    const clip = track.clips.id(clipId);

    if (!clip) {
      return res.status(404).json({
        success: false,
        message: "Clip not found!",
        errors: {
          clipId: "The requested clip does not exist in this track.",
        },
      });
    }

    clip.deleteOne();
    await project.save();

    return res.status(200).json({
      success: true,
      message: "Deleted the clip",
      project
    });
  } catch (error) {
    console.error("Create Clip Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error!",
      errors: {
        common: error.message,
      },
    });
  }
};
