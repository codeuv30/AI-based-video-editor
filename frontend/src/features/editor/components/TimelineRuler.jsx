import { TOTAL_SECONDS } from "../data/mockData";

const marks = [0, 120, 240, 360, 480, 600];
const format = (s) => `${String(s / 60).padStart(2, "0")}:00`;

const TimelineRuler = () => (
  <div className="tl__row tl__ruler">
    <div className="tl__label">04:12:08</div>
    <div className="tl__lane">
      {marks.map((s) => <span key={s} style={{ left: `${(s / TOTAL_SECONDS) * 100}%` }}>{format(s)}</span>)}
    </div>
  </div>
);

export default TimelineRuler;