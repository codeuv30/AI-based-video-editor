import { Eye, Lock, Volume2 } from "lucide-react";
import TimelineClip from "./TimelineClip";

const TimelineTrack = ({ label, type, main, clips }) => (
  <div className={`tl__row ${main ? "tl__row--main" : ""}`}>
    <div className="tl__label">
      <span>{label}</span>
      {type === "audio" && <button aria-label={`Mute ${label}`}><Volume2 size={13} /></button>}
      <button aria-label={`Hide ${label}`}><Eye size={13} /></button>
      <button aria-label={`Lock ${label}`}><Lock size={13} /></button>
    </div>
    <div className="tl__lane">
      {clips.map((clip) => <TimelineClip key={clip.id} type={type} {...clip} />)}
    </div>
  </div>
);

export default TimelineTrack;