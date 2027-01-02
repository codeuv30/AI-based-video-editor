import PropertyField from "./PropertyField";
import { formatTime } from "./Timeline";
import "../stylesheets/Properties.css";

const PropertiesPanel = ({ selected, assets }) => {
  const clip = selected?.clip;
  const asset = clip && assets.find((a) => a._id === clip.assetId);

  return (
    <aside className="properties panel" aria-label="Clip properties">
      {!clip ? (
        <p>Select a clip to see its properties.</p>
      ) : (
        <>
          <header className="properties__header">
            <h2>{asset?.originalName ?? clip.content}</h2><span>{selected.track.name}</span>
          </header>
          <h3>Timeline</h3>
          <div className="properties__grid">
            <PropertyField label="Position" value={formatTime(clip.timelineStart)} />
            <PropertyField label="Duration" value={formatTime(clip.duration)} />
          </div>
          <h3>Source trim</h3>
          <div className="properties__grid">
            <PropertyField label="Start time" value={formatTime(clip.sourceStart)} />
            <PropertyField label="End time" value={formatTime(clip.sourceEnd)} />
          </div>
        </>
      )}
    </aside>
  );
};

export default PropertiesPanel;