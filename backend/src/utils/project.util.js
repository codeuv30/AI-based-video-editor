export const getAssetType = (result) => {
  if (result.resource_type === "image") {
    return "image";
  }

  if (result.resource_type === "video" && result.is_audio) {
    return "audio";
  }

  if (result.resource_type === "video" && !result.is_audio) {
    return "video";
  }

  throw new Error("Unsupported asset type");
};

export const EPSILON = 1e-9;

// -----------------------------------------
// GET CLIP DURATION
// -----------------------------------------

export const getClipDuration = (project, trackId, clipId) => {
  const track = project.tracks.id(trackId);

  if (!track) {
    throw new Error("Track not found.");
  }

  const clip = track.clips.id(clipId);

  if (!clip) {
    throw new Error("Clip not found.");
  }

  if (clip.kind === "text") {
    return clip.duration;
  }

  if (clip.kind !== "media") {
    throw new Error("Unsupported clip kind.");
  }

  const asset = project.assets.id(clip.assetId);

  if (!asset) {
    throw new Error("Asset associated with this clip was not found.");
  }

  if (asset.type === "image") {
    return clip.duration;
  }

  if (asset.type === "video" || asset.type === "audio") {
    const sourceStart = clip.sourceStart ?? 0;
    const sourceEnd = clip.sourceEnd;
    const playbackRate = clip.playbackRate ?? 1;

    if (
      !Number.isFinite(sourceStart) ||
      !Number.isFinite(sourceEnd) ||
      sourceEnd <= sourceStart ||
      !Number.isFinite(playbackRate) ||
      playbackRate <= 0
    ) {
      throw new Error("Invalid media source range.");
    }

    return (sourceEnd - sourceStart) / playbackRate;
  }

  throw new Error("Unsupported asset type.");
};

// -----------------------------------------
// GET CLIP END
// -----------------------------------------

export const getClipEnd = (project, trackId, clipId) => {
  const track = project.tracks.id(trackId);

  if (!track) {
    throw new Error("Track not found.");
  }

  const clip = track.clips.id(clipId);

  if (!clip) {
    throw new Error("Clip not found.");
  }

  return clip.timelineStart + getClipDuration(project, trackId, clipId);
};

// -----------------------------------------
// GET TRACK END
// -----------------------------------------

export const getTrackEnd = (project, trackId) => {
  const track = project.tracks.id(trackId);

  if (!track) {
    throw new Error("Track not found.");
  }

  let trackEnd = 0;

  track.clips.forEach((clip) => {
    const clipEnd =
      clip.timelineStart + getClipDuration(project, trackId, clip._id);

    trackEnd = Math.max(trackEnd, clipEnd);
  });

  return trackEnd;
};

// -----------------------------------------
// RECALCULATE PROJECT DURATION
// -----------------------------------------

export const recalculateProjectDuration = (project) => {
  let projectDuration = 0;

  project.tracks.forEach((track) => {
    const trackEnd = getTrackEnd(project, track._id);

    projectDuration = Math.max(projectDuration, trackEnd);
  });

  return projectDuration;
};

// -----------------------------------------
// SHIFT CLIPS AFTER RESIZING
// -----------------------------------------

export const shiftClipsAfter = (
  project,
  trackId,
  clipId,
  oldClipEnd,
  durationDelta,
) => {
  const track = project.tracks.id(trackId);

  if (!track) {
    throw new Error("Track not found.");
  }

  if (Math.abs(durationDelta) <= EPSILON) {
    return track;
  }

  track.clips.forEach((clip) => {
    // Never shift the clip being resized.
    if (clip._id.toString() === clipId.toString()) {
      return;
    }

    // Shift only clips that were originally after this clip.
    if (clip.timelineStart >= oldClipEnd - EPSILON) {
      clip.timelineStart += durationDelta;
    }
  });

  return track;
};

// -----------------------------------------
// REORDER CLIP USING NEAREST BOUNDARY
// -----------------------------------------

export const reorderClipOnTrack = (
  project,
  trackId,
  clipId,
  requestedTimelineStart,
) => {
  const track = project.tracks.id(trackId);

  if (!track) {
    throw new Error("Track not found.");
  }

  const movingClip = track.clips.id(clipId);

  if (!movingClip) {
    throw new Error("Clip not found.");
  }

  // Sort by current timeline position.
  const orderedClips = [...track.clips].sort(
    (a, b) => a.timelineStart - b.timelineStart,
  );

  // Temporarily remove the moving clip.
  const remainingClips = orderedClips.filter(
    (clip) => clip._id.toString() !== movingClip._id.toString(),
  );

  let insertionIndex = remainingClips.length;

  for (let i = 0; i < remainingClips.length; i++) {
    const targetClip = remainingClips[i];

    const targetStart = targetClip.timelineStart;

    const targetEnd =
      targetStart + getClipDuration(project, trackId, targetClip._id);

    // Drop before this clip.
    if (requestedTimelineStart <= targetStart + EPSILON) {
      insertionIndex = i;
      break;
    }

    // Drop inside this clip: choose its nearest boundary.
    if (requestedTimelineStart < targetEnd - EPSILON) {
      const distanceFromStart = requestedTimelineStart - targetStart;

      const distanceFromEnd = targetEnd - requestedTimelineStart;

      insertionIndex = distanceFromStart <= distanceFromEnd ? i : i + 1;

      break;
    }
  }

  // Insert the moving clip at its new position.
  remainingClips.splice(insertionIndex, 0, movingClip);

  // Replace the track's clip order.
  track.clips.splice(0, track.clips.length, ...remainingClips);

  // Recalculate every start position from zero.
  let nextTimelineStart = 0;

  track.clips.forEach((clip) => {
    clip.timelineStart = nextTimelineStart;

    nextTimelineStart += getClipDuration(project, trackId, clip._id);
  });

  return track;
};
