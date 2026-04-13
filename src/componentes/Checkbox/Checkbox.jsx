import "./Checkbox.css";

/**
 * Checkbox component for boolean input selection.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.label] - Label displayed next to the checkbox
 * @param {boolean} [props.checked=false] - Controlled checked state
 * @param {boolean} [props.disabled=false] - Whether the checkbox is disabled
 * @param {(checked: boolean) => void} [props.onChange] - Callback triggered when value changes
 *
 * @returns {JSX.Element}
 */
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