import "./Radio.css";

/**
 * RadioButton component for selecting a single option within a group.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.label] - Label displayed next to the radio button
 * @param {string | number} props.value - Value associated with the radio option
 * @param {boolean} props.checked - Whether the radio is selected
 * @param {string} props.name - Group name (required for radio grouping)
 * @param {(value: string | number) => void} [props.onChange] - Callback triggered when selected
 * @param {boolean} [props.disabled=false] - Whether the radio is disabled
 *
 * @returns {JSX.Element}
 */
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