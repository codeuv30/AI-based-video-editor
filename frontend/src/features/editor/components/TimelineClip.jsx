import { TOTAL_SECONDS } from "../data/mockData";

const percent = (seconds) => `${(seconds / TOTAL_SECONDS) * 100}%`;

const TimelineClip = ({ name, type, position, duration, selected }) => (
  <div
    className={`clip clip--${type} ${selected ? "clip--selected" : ""}`}
    style={{ left: percent(position), width: percent(duration) }}
    title={name}
  >
    {type === "audio" ? <span className="sr-only">{name}</span> : <span>{name}</span>}
  </div>
);

export default TimelineClip;