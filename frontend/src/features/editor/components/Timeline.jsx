import { useEffect, useRef, useState } from "react";
import { SquareSplitHorizontal, Trash2, ZoomIn, ZoomOut } from "lucide-react";
import { getThumbnail } from "./Thumbnail";
import { arrange, clipEnd } from "../hooks/useEditor";
import "../stylesheets/Timeline.css";

const DRAG_PX = 5; // smaller pointer movement than this is a click, not a drag

// Display only: the clips to the right of the dragged one close up with no gaps.
const closeGap = (track, dragged) => {
  const sorted = [...track.clips].sort((a, b) => a.timelineStart - b.timelineStart);
  const index = sorted.findIndex((c) => c._id === dragged._id);
  let end = index > 0 ? clipEnd(sorted[index - 1]) : 0;
  return Object.fromEntries(
    sorted.slice(index + 1).map((c) => {
      const start = end;
      end += c.duration;
      return [c._id, start];
    })
  );
};

export const formatTime = (s = 0) => {
  const t = Math.round(s * 10);
  return `${String(Math.floor(t / 600)).padStart(2, "0")}:${((t % 600) / 10).toFixed(1).padStart(4, "0")}`;
};

const Timeline = ({ project, editor, selected, onSelect, time, onSeek, trackId, onTrack }) => {
  const [pps, setPps] = useState(12); // pixels per second
  const [drag, setDrag] = useState(null);
  const [pending, setPending] = useState(null); // dropped layout, shown while saving
  const moved = useRef(false); // stops the click that follows a drag from moving the playhead
  const tracks = [...(project?.tracks ?? [])].sort((a, b) => b.order - a.order);
  const length = project?.duration ?? 0;
  const step = [1, 2, 5, 10, 30, 60, 300].find((s) => s * pps >= 60) ?? 600;
  const inside = selected && time > selected.clip.timelineStart + 0.1 && time < clipEnd(selected.clip) - 0.1;
  const idle = !editor.busy;
  // Cut the selected clip if the playhead is in it, otherwise the clip under the playhead.
  const splits = (clip) => time > clip.timelineStart + 0.1 && time < clipEnd(clip) - 0.1;
  const under = [...tracks]
    .sort((a, b) => (b.type === "video") - (a.type === "video")) // video first
    .flatMap((track) => track.clips.map((clip) => ({ track, clip })))
    .find(({ clip }) => splits(clip));
  const target = inside ? selected : under;

  const cut = () => target && idle && editor.split(target.track, target.clip, time);
  const remove = () => selected && idle && editor.rippleDelete(selected.track._id, selected.clip._id);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest("input, textarea, select") || e.ctrlKey || e.metaKey) return;
      if (e.key.toLowerCase() === "s") cut();
      if (e.key === "Delete" || e.key === "Backspace") remove();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const seek = (e) => onSeek(Math.max(0, (e.clientX - e.currentTarget.getBoundingClientRect().left) / pps));

  const startDrag = (edge, track, clip) => (e) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    onSelect(clip._id);
    moved.current = false;
    if (editor.busy || e.button !== 0) return;
    setDrag({ edge, track, clip, x: e.clientX, delta: 0 });
  };
  const moveDrag = (e) => {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) > DRAG_PX) moved.current = true; // ignore tiny jitters while clicking
    if (moved.current) setDrag({ ...drag, delta: (e.clientX - drag.x) / pps });
  };
  const endDrag = () => {
    if (!drag) return;
    const { edge, track, clip, delta } = drag;
    setDrag(null);
    // Also covers dragging away and coming back to where it started.
    if (!moved.current || Math.abs(delta * pps) <= DRAG_PX) return;
    if (edge === "move") {
      const time = clip.timelineStart + delta;
      setPending(arrange(track, clip, time));
      return Promise.resolve(editor.move(track, clip, time)).finally(() => setPending(null));
    }
    editor.trim(track, clip, edge, (edge === "start" ? clip.timelineStart : clipEnd(clip)) + delta);
  };

  const preview = drag?.edge === "move" && moved.current ? closeGap(drag.track, drag.clip) : pending;

  const box = (clip) => {
    let start = preview?.[clip._id] ?? clip.timelineStart;
    let end = start + clip.duration;
    if (drag?.clip._id === clip._id) {
      if (drag.edge === "move") {
        start = Math.max(0, clip.timelineStart + drag.delta); // follows the pointer
        end = start + clip.duration;
      } else if (drag.edge === "start") start = Math.min(start + drag.delta, end - 0.1);
      else end = Math.max(end + drag.delta, start + 0.1);
    }
    return { left: start * pps, width: (end - start) * pps };
  };

  return (
    <section className="tl panel" aria-label="Timeline">
      <div className="tl__toolbar">
        <button className="icon-btn" title="Split from here" aria-label="Split from here" disabled={!target || !idle} onClick={cut}><SquareSplitHorizontal size={15} /></button>
        <button className="icon-btn" title="Ripple delete (Del)" aria-label="Ripple delete" disabled={!selected || !idle} onClick={remove}><Trash2 size={15} /></button>
        <span className="tl__clock">{formatTime(time)} / {formatTime(length)}</span>
        <div className="tl__zoom">
          <ZoomOut size={14} />
          <input type="range" aria-label="Zoom" min="2" max="80" value={pps} onChange={(e) => setPps(Number(e.target.value))} />
          <ZoomIn size={14} />
        </div>
      </div>

      <div className="tl__scroll">
        <div className="tl__content" style={{ width: `calc(var(--label) + 8px + ${length * pps}px)`, minWidth: "100%" }}>
          <div className="tl__row tl__ruler">
            <div className="tl__label" />
            <div className="tl__lane" onClick={seek}>
              {Array.from({ length: Math.ceil(length / step) }, (_, i) => (
                <span key={i} style={{ left: i * step * pps }}>{formatTime(i * step)}</span>
              ))}
            </div>
          </div>

          {tracks.map((track) => (
            <div key={track._id} className={`tl__row ${track.type === "video" ? "tl__row--main" : ""}`}>
              <button type="button" className="tl__label" aria-pressed={trackId === track._id} onClick={() => onTrack(track._id)}>
                {track.name}
              </button>
              <div className="tl__lane" onClick={seek}>
                {track.clips.map((clip) => {
                  const asset = project.assets.find((a) => a._id === clip.assetId);
                  const name = asset?.originalName ?? clip.content ?? "Clip";
                  const thumbnail = getThumbnail(asset);
                  return (
                    <div
                      key={clip._id}
                      role="button"
                      tabIndex={0}
                      title={name}
                      aria-pressed={selected?.clip._id === clip._id}
                      className={`clip clip--${track.type} ${selected?.clip._id === clip._id ? "clip--selected" : ""} ${drag?.clip._id === clip._id ? "clip--dragging" : ""}`}
                      style={{ ...box(clip), ...(thumbnail && { backgroundImage: `url("${thumbnail}")` }) }}
                      onPointerDown={startDrag("move", track, clip)}
                      onPointerMove={moveDrag}
                      onPointerUp={endDrag}
                      onPointerCancel={() => setDrag(null)}
                      onClick={(e) => { e.stopPropagation(); if (moved.current) return; onSelect(clip._id); onSeek(clip.timelineStart + (e.clientX - e.currentTarget.getBoundingClientRect().left) / pps); }}
                      onKeyDown={(e) => e.key === "Enter" && onSelect(clip._id)}
                    >
                      <span>{name}</span>
                      {idle && ["start", "end"].map((edge) => (
                        <i key={edge} className={`clip__handle clip__handle--${edge}`} onClick={(e) => e.stopPropagation()}
                          onPointerDown={startDrag(edge, track, clip)} />
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="tl__playhead" style={{ left: `calc(var(--label) + 8px + ${time * pps}px)` }} />
        </div>
      </div>
    </section>
  );
};

export default Timeline;