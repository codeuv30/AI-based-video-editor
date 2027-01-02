import { useEffect, useRef, useState } from "react";
import { Maximize, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { clipEnd } from "../hooks/useEditor";
import { formatTime } from "./Timeline";
import "../stylesheets/Preview.css";

const clipAt = (track, time) => track.clips.find((c) => time >= c.timelineStart && time < clipEnd(c));

/** A <video> or <audio> element that follows the timeline. */
const SyncedMedia = ({ tag: Tag, src, clip, time, playing, muted }) => {
  const ref = useRef(null);
  const rate = clip.playbackRate || 1;
  const target = clip.sourceStart + (time - clip.timelineStart) * rate;

  const sync = () => {
    const el = ref.current;
    if (el.playbackRate !== rate) el.playbackRate = rate;
    // While playing, only correct real drift; constant seeking makes playback stutter.
    if (!el.seeking && Math.abs(el.currentTime - target) > (playing ? 0.5 : 0.02)) el.currentTime = target;
    if (playing && el.paused) el.play().catch(() => {});
    if (!playing && !el.paused) el.pause();
  };

  useEffect(sync);

  return <Tag ref={ref} src={src} muted={muted} preload="auto" playsInline onLoadedMetadata={sync} onSeeked={sync} />;
};

const PreviewPanel = ({ project, time, playing, buffering, onSeek, onToggle }) => {
  const stage = useRef(null);
  const [muted, setMuted] = useState(false);
  const [w, h] = (project?.aspectRatio ?? "16:9").split(":").map(Number);
  const ratio = w / h;
  const duration = project?.duration ?? 0;
  const tracks = [...(project?.tracks ?? [])].sort((a, b) => b.order - a.order);
  // At the very end, keep showing the last frame.
  const at = Math.max(0, Math.min(time, duration - 0.01));
  const assetOf = (clip) => project.assets.find((a) => a._id === clip.assetId);

  const layers = tracks
    .map((track) => ({ track, clip: clipAt(track, at) }))
    .filter((layer) => layer.clip && assetOf(layer.clip));
  const visual = layers.find((l) => l.track.type === "video"); // topmost video track
  const graphic = layers.find((l) => l.track.type === "graphics"); // drawn over the video
  const audio = layers.filter((l) => l.track.type === "audio");

  const edges = [0, duration, ...tracks.flatMap((t) => t.clips.flatMap((c) => [c.timelineStart, clipEnd(c)]))];
  const previous = () => onSeek(Math.max(0, ...edges.filter((e) => e < time - 0.05)));
  const next = () => onSeek(Math.min(duration, ...edges.filter((e) => e > time + 0.05)));

  const media = ({ clip }, tag) => (
    <SyncedMedia key={clip._id} tag={tag} src={assetOf(clip).fileUrl} clip={clip} time={at} playing={playing && !buffering} muted={muted} />
  );

  return (
    <section className="preview" aria-label="Preview">
      <div className="preview__stage" ref={stage}>
        <div className="preview__frame" style={{ aspectRatio: ratio, "--ratio": ratio }}>
          {visual && (assetOf(visual.clip).type === "image"
            ? <img src={assetOf(visual.clip).fileUrl} alt="" />
            : media(visual, "video"))}
          {graphic && <img src={assetOf(graphic.clip).fileUrl} alt="" />}
        </div>
        {audio.map((layer) => media(layer, "audio"))}
      </div>

      <div className="preview__controls panel">
        <button className="icon-btn" aria-label="Previous cut" onClick={previous}><SkipBack size={15} /></button>
        <button className="editor-btn editor-btn--primary" aria-label={playing ? "Pause" : "Play"} disabled={!duration} onClick={onToggle}>
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
        <button className="icon-btn" aria-label="Next cut" onClick={next}><SkipForward size={15} /></button>
        <span className="preview__time">{formatTime(time)} <small>/ {formatTime(duration)}</small></span>
        <input className="preview__seek" type="range" aria-label="Seek" min="0" max={duration} step="0.01" value={time} onChange={(e) => onSeek(Number(e.target.value))} />
        <button className="icon-btn" aria-label={muted ? "Unmute" : "Mute"} onClick={() => setMuted((v) => !v)}>
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <button className="icon-btn" aria-label="Fullscreen" onClick={() => stage.current.requestFullscreen?.()}><Maximize size={16} /></button>
      </div>
    </section>
  );
};

export default PreviewPanel;