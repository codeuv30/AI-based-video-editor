import { Maximize, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import "../stylesheets/Preview.css";

const PreviewPanel = () => (
  <section className="preview" aria-label="Preview">
    <div className="preview__stage">
      <img src="/images/preview-frame.webp" alt="Video preview" />
    </div>
    <div className="preview__controls panel">
      <button className="icon-btn" aria-label="Previous"><SkipBack size={15} /></button>
      <button className="editor-btn editor-btn--primary" aria-label="Play"><Play size={15} /></button>
      <button className="icon-btn" aria-label="Next"><SkipForward size={15} /></button>
      <span className="preview__time">04:12 <small>/ 11:46</small></span>
      <button className="icon-btn" aria-label="Volume"><Volume2 size={16} /></button>
      <button className="icon-btn" aria-label="Fullscreen"><Maximize size={16} /></button>
    </div>
  </section>
);

export default PreviewPanel;