import { useState } from "react";
import { Pause, Play } from "lucide-react";
import Reveal from "../../../../shared/components/Reveal";
import usePlayback from "./usePlayback";
import { CUT_SECONDS, RAW_SECONDS, captionAt, formatDuration, formatTimecode, getTracks } from "./timeline";
import "./EditorPreview.css";

const DECISIONS = [
  { id: "trim", title: "Trim 7 dead-air pauses", on: "14:28 raw cut down to 04:18.", off: "Pauses kept. Full 14:28 cut." },
  { id: "grade", title: "Cinematic LUT, -14 LUFS", on: "Balanced skin tones and vocal clarity.", off: "Showing ungraded footage." },
  { id: "captions", title: "Auto captions", on: "Styled captions on the CAP track.", off: "No captions on this cut." },
  { id: "duck", title: "Duck music under dialogue", on: "Music dips whenever someone speaks.", off: "Music stays at full level." },
];

const POINTS = [
  { title: "Frame-accurate multitrack", body: "Seven dedicated tracks with contextual inspectors and smooth transport." },
  { title: "Approvals before rendering", body: "Inspect the AI’s 4-act plan and override any decision before export." },
  { title: "Ask FRAME AI inside the cut", body: "Duck music, restyle captions, or punch in on a face with a prompt." },
];

const STATS = [
  { value: "7", label: "timeline tracks" },
  { value: "4K", label: "max export resolution" },
  { value: "60fps", label: "frame-accurate playback" },
  { value: "90%", label: "less manual scrubbing" },
];

const EditorDemo = () => {
  const [settings, setSettings] = useState({ trim: true, grade: true, captions: true, duck: false });
  const { progress, setProgress, playing, setPlaying } = usePlayback();
  const duration = settings.trim ? CUT_SECONDS : RAW_SECONDS;
  const timecode = formatTimecode(progress * duration);
  const tracks = getTracks(settings);
  const toggle = (id) => setSettings((current) => ({ ...current, [id]: !current[id] }));
  const PlayIcon = playing ? Pause : Play;

  return (
    <div className="studio" role="group" aria-label="Interactive editor demo with sample footage">
      <div className="studio__bar">
        <span className="studio__file">interview_raw.mp4</span>
        <span className="studio__hint">Try it: play, scrub, or switch off an AI decision</span>
        <span className="studio__length">{formatDuration(duration)}</span>
      </div>

      <div className="studio__body">
        <div className="studio__player">
          <img
            src="/images/preview-frame.webp"
            alt="Sample footage: a hiker overlooking mountains at sunrise"
            className={settings.grade ? undefined : "is-flat"}
            width="650"
            height="310"
          />
          <button type="button" className={`studio__play ${playing ? "is-playing" : ""}`} onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause demo" : "Play demo"}>
            <PlayIcon size={22} aria-hidden="true" />
          </button>
          <span className="studio__timecode">{timecode}</span>
          {settings.captions && <span className="studio__caption">{captionAt(progress)}</span>}
        </div>

        <div className="studio__plan">
          <h3>AI decisions</h3>
          {DECISIONS.map(({ id, title, on, off }) => (
            <button key={id} type="button" role="switch" aria-checked={settings[id]} className="decision" onClick={() => toggle(id)}>
              <span>
                <strong>{title}</strong>
                <small>{settings[id] ? on : off}</small>
              </span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div className="timeline">
        {tracks.map((track) => (
          <div className="timeline__track" key={track.id}>
            <abbr title={track.name}>{track.id}</abbr>
            <div className="timeline__lane">
              {track.clips.map(([left, width], index) => (
                <i
                  key={index}
                  className={track.id === "MUS" && settings.duck ? "is-ducked" : undefined}
                  style={{ left: `${left}%`, width: `${width}%`, backgroundColor: track.color }}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="timeline__scrub">
          <i className="timeline__playhead" style={{ left: `${progress * 100}%` }} aria-hidden="true" />
          <input
            type="range"
            min="0"
            max="1000"
            value={Math.round(progress * 1000)}
            onChange={(event) => {
              setPlaying(false);
              setProgress(Math.min(0.999, Number(event.target.value) / 1000));
            }}
            aria-label="Playhead position"
            aria-valuetext={timecode}
          />
        </div>
      </div>
    </div>
  );
};

const EditorPreview = () => (
  <section className="editor-preview container" id="editor-preview">
    <EditorDemo />

    <div className="editor__story">
      <Reveal className="section-heading">
        <h2>A cut you actually control.</h2>
        <p>
          Upload unedited camera rolls. FRAME delivers a frame-accurate multitrack timeline ready
          for manual refinement, and nothing renders until you approve it.
        </p>
      </Reveal>
      <ul className="editor__points">
        {POINTS.map((point, index) => (
          <Reveal as="li" key={point.title} delay={index * 80}>
            <strong>{point.title}</strong>
            <span>{point.body}</span>
          </Reveal>
        ))}
      </ul>
    </div>

    <dl className="editor__stats">
      {STATS.map((stat) => (
        <div key={stat.label}>
          <dt>{stat.label}</dt>
          <dd>{stat.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default EditorPreview;
