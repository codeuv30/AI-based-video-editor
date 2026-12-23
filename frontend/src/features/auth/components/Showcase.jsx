import { Scissors } from "lucide-react";
import "../stylesheets/Showcase.css";

const DURATION = 258; // 04:18
const PLAYHEAD = 128; // 02:08
const at = (seconds) => `${(seconds / DURATION) * 100}%`;

const RULER = [[0, "00:00"], [60, "01:00"], [PLAYHEAD, "02:08"], [180, "03:00"], [225, "03:45"]];

// Clips are [name, start %, width %]. Widths past 100% run off the edge.
const TRACKS = [
  { id: "V1", name: "Video", tone: "video", clips: [["Coast_Drone_01.mov", 0, 20], ["Highway_1_Tracking.mov", 21, 25], ["Cliff_Turn_03.mov", 47, 22], ["Sunset_Horizon_04.mov", 70, 38]] },
  { id: "T1", name: "Captions", tone: "caption", clips: [["“Before sunrise on 101”", 0, 18], ["“We took Highway 1…”", 19, 23], ["“Pacific mist cleared”", 44, 20], ["“Golden hour finale”", 65, 43]] },
  { id: "A1", name: "Dialogue", tone: "dialogue", clips: [["VO_Narration_01", 0, 18], ["VO_Narration_02", 19, 23], ["VO_Narration_03", 43, 65]] },
  { id: "A2", name: "Music", tone: "music", clips: [["Pacific_Pulse_Score.wav", 0, 108]] },
];

/** Decorative editor preview beside the auth forms. */
const Showcase = () => (
  <aside className="showcase" aria-hidden="true">
    <p className="showcase__headline">Raw footage in. Director’s cut out.</p>

    <div className="showcase__window">
      <div className="showcase__frame">
        <img src="/images/showcase-coast.jpg" alt="" width="754" height="282" />
        <span className="showcase__tag showcase__tag--time">00:02:08:19</span>
        <span className="showcase__tag showcase__tag--format">4K ProRes, 24 fps</span>
        <span className="showcase__caption">We took Highway 1 before the fog lifted.</span>
      </div>

      <div className="showcase__status">
        <p><Scissors size={15} /> <b>AI decisions</b> 7 dead-air pauses trimmed, 14:28 to 04:18</p>
        <span><em>00:02:08:19</em> / 00:04:18:00</span>
      </div>

      <div className="showcase__timeline">
        <div className="showcase__row showcase__ruler">
          <span />
          <div>
            {RULER.map(([seconds, label]) => (
              <span key={label} className={seconds === PLAYHEAD ? "is-current" : undefined} style={{ left: at(seconds) }}>{label}</span>
            ))}
          </div>
        </div>
        {TRACKS.map((track) => (
          <div className="showcase__row" key={track.id}>
            <span><b>{track.id}</b> {track.name}</span>
            <div>
              {track.clips.map(([name, left, width]) => (
                <i key={name} className={`is-${track.tone}`} style={{ left: `${left}%`, width: `${width}%` }}>{name}</i>
              ))}
            </div>
          </div>
        ))}
        <div className="showcase__playhead" style={{ "--position": PLAYHEAD / DURATION }} />
      </div>
    </div>
  </aside>
);

export default Showcase;