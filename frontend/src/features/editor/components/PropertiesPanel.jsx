import PropertyField from "./PropertyField";
import PropertySlider from "./PropertySlider";
import "../stylesheets/Properties.css";

const PropertiesPanel = () => (
  <aside className="properties panel" aria-label="Clip properties">
    <header className="properties__header">
      <h2>Interview.mov</h2><span>Video 1</span>
    </header>
    <h3>Timeline</h3>
    <div className="properties__grid">
      <PropertyField label="Position" value="02:54.0" />
      <PropertyField label="Duration" value="05:25.0" />
    </div>
    <h3>Source trim</h3>
    <div className="properties__grid">
      <PropertyField label="Start time" value="00:14.0" />
      <PropertyField label="End time" value="05:39.0" />
    </div>
    <div className="properties__grid">
      <PropertyField label="Scale" value="100%" />
      <PropertyField label="Rotation" value="0°" />
    </div>
    <PropertySlider label="Opacity" value={100} />
    <PropertySlider label="Volume" value={85} />
  </aside>
);

export default PropertiesPanel;