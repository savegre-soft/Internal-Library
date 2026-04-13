import "./DatePicker.css";

/**
 * DatePicker component for selecting dates.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.label] - Label displayed above the input
 * @param {string} [props.value] - Selected date value (format: YYYY-MM-DD)
 * @param {(value: string) => void} [props.onChange] - Callback triggered when date changes
 * @param {string} [props.min] - Minimum selectable date (format: YYYY-MM-DD)
 * @param {string} [props.max] - Maximum selectable date (format: YYYY-MM-DD)
 * @param {boolean} [props.disabled=false] - Whether the input is disabled
 *
 * @returns {JSX.Element}
 */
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