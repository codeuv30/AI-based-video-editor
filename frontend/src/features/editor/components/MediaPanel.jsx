import { Upload } from "lucide-react";

const MediaPanel = () => (
  <div className="sidebar__body">
    <label className="media-drop">
      <Upload size={20} />
      <span>Upload videos, audio or images</span>
      <input type="file" accept="video/*,audio/*,image/*" multiple className="sr-only" />
    </label>
  </div>
);

export default MediaPanel;