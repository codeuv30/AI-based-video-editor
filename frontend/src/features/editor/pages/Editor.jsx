import { useEffect, useState } from "react";
import { useParams } from "react-router";
import ErrorToast from "../components/ErrorToast";
import useEditor from "../hooks/useEditor";
import { MotionConfig } from "motion/react";
import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import PreviewPanel from "../components/PreviewPanel";
import PropertiesPanel from "../components/PropertiesPanel";
import Timeline from "../components/Timeline";
import useDocumentTitle from "../../../shared/hooks/useDocumentTitle";
import "../stylesheets/Editor.css";

const Editor = () => {
  useDocumentTitle("Editor");
  const { projectId } = useParams();
  const editor = useEditor(projectId);
  const { project, busy } = editor;
  const [clipId, setClipId] = useState(null);
  const [trackId, setTrackId] = useState(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const duration = project?.duration ?? 0;

  const seek = (value) => setTime(Math.max(0, Math.min(value, duration)));

  const togglePlay = () => {
    if (!playing && time >= duration) setTime(0); // replay from the start
    setPlaying(!playing);
  };

  useEffect(() => {
    if (!playing) return;
    let frame;
    let last = performance.now();
    const tick = () => {
      const now = performance.now();
      const passed = (now - last) / 1000;
      last = now;
      // Hold the playhead while video or audio is still loading.
      const loading = [...document.querySelectorAll(".preview__stage video, .preview__stage audio")]
        .some((el) => !el.ended && !el.error && (el.seeking || el.readyState < 3));
      setBuffering(loading);
      if (!loading) setTime((t) => Math.min(duration, t + passed));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, duration]);

  // Stop at the end, and keep the playhead inside a project that got shorter.
  useEffect(() => {
    if (time < duration) return;
    setPlaying(false);
    if (time > duration) setTime(duration);
  }, [time, duration]);

  const selected = project?.tracks
    .flatMap((track) => track.clips.map((clip) => ({ track, clip })))
    .find(({ clip }) => clip._id === clipId);

  return (
    <MotionConfig reducedMotion="user">
      <ErrorToast />
      <div className="editor" data-lenis-prevent>
        <TopBar name={project?.name} status={busy ? "Saving…" : "Saved"} />
        <main className="editor__workspace">
          <Sidebar media={{
            assets: project?.assets ?? [],
            busy,
            onUpload: editor.upload,
            onAdd: (asset) => editor.addClip(asset, trackId),
            onDelete: editor.removeAsset,
          }} />
          <PreviewPanel project={project} time={time} playing={playing} buffering={buffering} onSeek={seek} onToggle={togglePlay} />
          <PropertiesPanel selected={selected} assets={project?.assets ?? []} />
        </main>
        <Timeline project={project} editor={editor} selected={selected} onSelect={setClipId}
          time={time} onSeek={seek} trackId={trackId} onTrack={setTrackId} />
      </div>
    </MotionConfig>
  );
};

export default Editor;