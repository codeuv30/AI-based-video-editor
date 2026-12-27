import { Link2, Scissors, Trash2, ZoomIn, ZoomOut } from "lucide-react";
import TimelineRuler from "./TimelineRuler";
import TimelineTrack from "./TimelineTrack";
import { tracks, TOTAL_SECONDS } from "../data/mockData";
import "../stylesheets/Timeline.css";

const PLAYHEAD = 252;

const Timeline = () => (
  <section className="tl panel" aria-label="Timeline">
    <div className="tl__toolbar">
      <button className="icon-btn" aria-label="Split"><Scissors size={15} /></button>
      <button className="icon-btn" aria-label="Delete"><Trash2 size={15} /></button>
      <button className="icon-btn" aria-label="Snap"><Link2 size={15} /></button>
      <div className="tl__zoom">
        <ZoomOut size={14} /><input type="range" aria-label="Zoom" defaultValue="35" /><ZoomIn size={14} />
      </div>
    </div>
    <div className="tl__scroll">
      <div className="tl__content">
        <TimelineRuler />
        {tracks.map((track) => <TimelineTrack key={track.id} {...track} />)}
        <div className="tl__playhead" style={{ "--at": PLAYHEAD / TOTAL_SECONDS }} />
      </div>
    </div>
  </section>
);

export default Timeline;