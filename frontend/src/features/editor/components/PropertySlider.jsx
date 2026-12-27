const PropertySlider = ({ label, value }) => (
  <label className="slider">
    <span>{label}<b>{value}%</b></span>
    <input type="range" min="0" max="100" value={value} readOnly disabled />
  </label>
);

export default PropertySlider;