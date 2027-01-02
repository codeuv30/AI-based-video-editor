import { useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector, useStore } from "react-redux";
import {
  handleCreateClip,
  handleDeleteAsset,
  handleDeleteClip,
  handleGetProject,
  handleUpdateClip,
  handleUploadAsset,
} from "../services/editor.api";
import { setErrors, setSuccessMessage } from "../state/editor.slice";

const IMAGE_SECONDS = 5;
const round = (n) => Math.round(n * 1000) / 1000;
export const clipEnd = (c) => c.timelineStart + c.duration;

// Where every clip on the track ends up if `clip` is dropped at `time`.
// Others never move: the dragged clip goes to the free space closest to `time`.
// Where every clip on the track ends up if `clip` is dropped at `time`. Others only move right.
export const arrange = (track, clip, time) => {
  const others = track.clips.filter((c) => c._id !== clip._id).sort((a, b) => a.timelineStart - b.timelineStart);
  const wanted = Math.max(0, round(time));
  let index = others.findIndex((c) => c.timelineStart + c.duration / 2 > wanted);
  if (index < 0) index = others.length;

  const previousEnd = index ? clipEnd(others[index - 1]) : 0;
  const start = Math.max(previousEnd, Math.min(wanted, others[index]?.timelineStart ?? Infinity));
  const positions = { [clip._id]: start };

  let end = start + clip.duration;
  others.forEach((c, i) => {
    positions[c._id] = i < index ? c.timelineStart : Math.max(c.timelineStart, end);
    if (i >= index) end = positions[c._id] + c.duration;
  });
  return positions;
};

const useEditor = (projectId) => {
  const dispatch = useDispatch();
  const store = useStore();
  const stored = useSelector((s) => s.project.selectedProject);
  const project = stored?._id === projectId ? stored : null;
  const { loading: busy, errors } = useSelector((s) => s.editor);
  const error = Object.values(errors ?? {}).join(" ");
  const lock = useRef(false);

  const reset = useCallback(() => {
    dispatch(setErrors(null));
    dispatch(setSuccessMessage(null));
  }, [dispatch]);

  useEffect(() => reset, [reset]);

  // One edit at a time, so a slow response can't overwrite a newer one.
  const run = async (task) => {
    if (lock.current) return;
    lock.current = true;
    try {
      await task();
    } finally {
      lock.current = false;
    }
  };

  useEffect(() => {
    if (projectId) run(() => handleGetProject(projectId, dispatch));
  }, [projectId]);

  const upload = (files) =>
    run(async () => {
      for (const file of files) {
        if (!(await handleUploadAsset(projectId, file, dispatch))) break;
      }
    });

  const removeAsset = (assetId) => run(() => handleDeleteAsset(projectId, assetId, dispatch));

  const addClip = (asset, preferredTrackId) =>
    run(async () => {
      // 5s, or the whole project if it is shorter. An empty project gets 5s.
      const imageSeconds = Math.min(IMAGE_SECONDS, project.duration || IMAGE_SECONDS);
      const type = { video: "video", audio: "audio", image: "graphics" }[asset.type];
      const tracks = project.tracks.filter((t) => t.type === type).sort((a, b) => a.order - b.order);
      const track = tracks.find((t) => t._id === preferredTrackId) ?? tracks[0];
      if (!track) {
        dispatch(setErrors({ common: `This project has no ${type} track.` }));
        return;
      }
      await handleCreateClip(projectId, track._id, {
        kind: "media",
        assetId: asset._id,
        timelineStart: Math.max(0, ...track.clips.map(clipEnd)),
        transform: { x: 0, y: 0, width: 100, height: 100 },
        sourceStart: 0,
        sourceEnd: asset.type === "image" ? imageSeconds : asset.duration,
        ...(asset.type === "image" && { duration: imageSeconds }),
        playbackRate: 1,
      }, dispatch);
    });

  // edge: "start" | "end", time: new position of that edge on the timeline
  const trim = (track, clip, edge, time) =>
    run(async () => {
      const rate = clip.playbackRate || 1;
      const asset = project.assets.find((a) => a._id === clip.assetId);
      const isImage = asset?.type === "image";
      const max = isImage ? Infinity : asset?.duration ?? Infinity; // images and text have no limit
      const others = track.clips.filter((c) => c._id !== clip._id);
      const MIN = 0.1;

      if (edge === "start") {
        const previousEnd = Math.max(0, ...others.map(clipEnd).filter((end) => end <= clip.timelineStart + 0.001));
        const earliest = isImage ? previousEnd : Math.max(previousEnd, clip.timelineStart - clip.sourceStart / rate);
        const next = Math.min(Math.max(time, earliest), clipEnd(clip) - MIN);
        await handleUpdateClip(projectId, track._id, clip._id, {
          timelineStart: round(next),
          ...(isImage
            ? { duration: round(clipEnd(clip) - next) }
            : { sourceStart: round(Math.max(0, clip.sourceStart + (next - clip.timelineStart) * rate)) }),
        }, dispatch);
      } else {
        const nextStart = Math.min(Infinity, ...others.map((c) => c.timelineStart).filter((s) => s >= clipEnd(clip) - 0.001));
        const latest = Math.min(nextStart, isImage ? Infinity : clip.timelineStart + (max - clip.sourceStart) / rate);
        const next = Math.max(Math.min(time, latest), clip.timelineStart + MIN);
        await handleUpdateClip(projectId, track._id, clip._id, {
          // Clamp after rounding, so sourceEnd can never exceed the file's length.
          ...(isImage
            ? { duration: round(next - clip.timelineStart) }
            : { sourceEnd: Math.min(max, round(clip.sourceStart + (next - clip.timelineStart) * rate)) }),
        }, dispatch);
      }
    });

  const move = (track, clip, time) =>
    run(async () => {
      const positions = arrange(track, clip, time);
      const changed = track.clips.filter((c) => Math.abs(positions[c._id] - c.timelineStart) > 0.001);
      if (!changed.length) return;

      const patch = (id, timelineStart) =>
        handleUpdateClip(projectId, track._id, id, { timelineStart }, dispatch, { updateProject: false });

      // Park the dragged clip past the end, shift the others from the right, then drop it in.
      // This way no two clips overlap between requests.
      const others = changed.filter((c) => c._id !== clip._id).sort((a, b) => positions[b._id] - positions[a._id]);
      const park = Math.max(...track.clips.map((c) => Math.max(clipEnd(c), positions[c._id] + c.duration)));
      const steps = others.length
        ? [[clip._id, park], ...others.map((c) => [c._id, positions[c._id]]), [clip._id, positions[clip._id]]]
        : [[clip._id, positions[clip._id]]];

      for (const [id, start] of steps) {
        if (!(await patch(id, start))) break;
      }
      const reason = store.getState().editor.errors;
      await handleGetProject(projectId, dispatch); // redraw once, with what was really saved
      if (reason) dispatch(setErrors(reason));
    });

  // Cut = shorten the clip, then create the second half right after it.
  const split = (track, clip, time) =>
    run(async () => {
      const rate = clip.playbackRate || 1;
      const cut = round(clip.sourceStart + (time - clip.timelineStart) * rate);
      const { x, y, width, height } = clip.transform;
      const isImage = project.assets.find((a) => a._id === clip.assetId)?.type === "image";
      const firstLength = round(time - clip.timelineStart);
      const shortened = await handleUpdateClip(projectId, track._id, clip._id, isImage ? { duration: firstLength } : { sourceEnd: cut }, dispatch, { updateProject: false });
      if (!shortened) return;

      const created = await handleCreateClip(projectId, track._id, {
        kind: clip.kind,
        assetId: clip.assetId,
        ...(clip.kind === "text" && { content: clip.content, style: clip.style }),
        transform: { x, y, width, height },
        timelineStart: clip.timelineStart + (isImage ? firstLength : (cut - clip.sourceStart) / rate),
        ...(isImage
          ? { sourceStart: 0, sourceEnd: round(clip.duration - firstLength), duration: round(clip.duration - firstLength) }
          : { sourceStart: cut, sourceEnd: clip.sourceEnd }),
        playbackRate: rate,
      }, dispatch);

      if (!created) {
        // Undo the shortening, then keep showing why the cut failed.
        const reason = store.getState().editor.errors;
        await handleUpdateClip(projectId, track._id, clip._id, isImage ? { duration: clip.duration } : { sourceEnd: clip.sourceEnd }, dispatch);
        dispatch(setErrors(reason));
      }
    });

  const rippleDelete = (trackId, clipId) =>
    run(() => handleDeleteClip(projectId, trackId, clipId, dispatch));

  return { project, busy, error, upload, removeAsset, addClip, trim, move, split, rippleDelete };
};

export default useEditor;