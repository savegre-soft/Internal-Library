import "./Checkbox.css";

export default function Checkbox({
  label,
  checked = false,
  disabled = false,
  onChange,
}) {
  return (
    <label className={`checkbox ${disabled ? "checkbox-disabled" : ""}`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked)}
      />
      <span className="checkbox-mark"></span>
      {label && <span className="checkbox-label">{label}</span>}
    </label>
  );
}