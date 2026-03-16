import "./Radio.css";

export default function RadioButton({
  label,
  value,
  checked,
  name,
  onChange,
  disabled = false
}) {
  return (
    <label className={`radio ${disabled ? "radio-disabled" : ""}`}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.value)}
      />
      <span className="radio-mark"></span>
      {label && <span className="radio-label">{label}</span>}
    </label>
  );
}