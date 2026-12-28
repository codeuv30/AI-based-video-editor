import { useState } from "react";
import { Film, MoreHorizontal } from "lucide-react";
import useNavigateWithPageTransition from "../../../shared/components/NavigateWithPageTransition";

// 75 -> "1:15", 3725 -> "1:02:05"
const formatDuration = (seconds = 0) => {
  const total = Math.round(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
};

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "—";

const ProjectCard = ({ project, onDelete }) => {
  const navigate = useNavigateWithPageTransition();
  const [confirm, setConfirm] = useState(false);
  const { _id, name, thumbnail, duration, resolution, fps, aspectRatio, assets = [], tracks = [], createdAt, updatedAt } = project;
  const title = name || "Untitled project";

  const details = [
    ["Resolution", resolution ? `${resolution.width}×${resolution.height}` : "—"],
    ["Frame rate", fps ? `${fps} fps` : "—"],
    ["Aspect ratio", aspectRatio || "—"],
    ["Duration", formatDuration(duration)],
    ["Assets", assets.length],
    ["Tracks", tracks.length],
    ["Created", formatDate(createdAt)],
    ["Edited", formatDate(updatedAt)],
  ];

  return (
    <article className="card">
      <div className="card__thumb">
        {thumbnail ? <img src={thumbnail} alt="" /> : <Film size={28} aria-hidden="true" />}
        <span>{formatDuration(duration)}</span>
      </div>
      <div className="card__body">
        <h3 title={title}>{title}</h3>
        <dl className="card__details">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="card__foot">
          <button type="button" className="card__open" onClick={() => navigate(`/editor/${_id}`)}>
            Open
          </button>
          <details onToggle={() => setConfirm(false)}>
            <summary aria-label={`More actions for ${title}`}><MoreHorizontal size={18} /></summary>
            <button type="button" onClick={() => (confirm ? onDelete(_id) : setConfirm(true))}>
              {confirm ? "Confirm delete" : "Delete"}
            </button>
          </details>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;