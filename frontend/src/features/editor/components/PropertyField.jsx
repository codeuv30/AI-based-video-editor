const PropertyField = ({ label, value }) => (
  <label className="field">
    <span>{label}</span>
    <input value={value} readOnly />
  </label>
);

export default PropertyField;