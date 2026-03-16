import "./DatePicker.css";

export default function DatePicker({
  label,
  value,
  onChange,
  min,
  max,
  disabled = false
}) {
  return (
    <div className="datepicker">
      {label && <label className="datepicker-label">{label}</label>}

      <input
        type="date"
        className="datepicker-input"
        value={value}
        min={min}
        max={max}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.value)}
      />
    </div>
  );
}