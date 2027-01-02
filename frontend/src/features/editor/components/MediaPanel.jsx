import { Plus, Trash2, Upload } from "lucide-react";
import { getThumbnail } from "./Thumbnail";

const MediaPanel = ({ assets, busy, onUpload, onAdd, onDelete }) => (
  <div className="sidebar__body">
    <label className="media-drop">
      <Upload size={20} />
      <span>{busy ? "Working…" : "Upload videos, audio or images"}</span>
      <input type="file" accept="video/*,audio/*,image/*" multiple className="sr-only" disabled={busy}
        onChange={(e) => { onUpload([...e.target.files]); e.target.value = ""; }} />
    </label>

    <ul className="media-grid">
      {assets.map((asset) => (
        <li key={asset._id} className="media-card">
          <div className="media-card__thumb">
            <img src={getThumbnail(asset)} alt="" loading="lazy" />
            <div className="media-card__actions">
              <button className="icon-btn" aria-label={`Add ${asset.originalName} to timeline`} title="Add to timeline" disabled={busy} onClick={() => onAdd(asset)}>
                <Plus size={15} />
              </button>
              <button className="icon-btn" aria-label={`Delete ${asset.originalName}`} title="Delete asset" disabled={busy}
                onClick={() => window.confirm(`Delete ${asset.originalName}?`) && onDelete(asset._id)}>
                <Trash2 size={15} />
              </button>
            </div>
          </div>
          <span title={asset.originalName}>{asset.originalName}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default MediaPanel;