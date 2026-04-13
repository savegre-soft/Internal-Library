import { useState } from "react";
import "./Switch.css";

/**
 * Switch component for toggling boolean values.
 *
 * Supports both controlled and uncontrolled modes.
 *
 * @component
 * @param {Object} props - Component props
 * @param {boolean} [props.checked] - Controlled checked state
 * @param {boolean} [props.defaultChecked=false] - Initial value for uncontrolled mode
 * @param {(checked: boolean) => void} [props.onChange] - Callback triggered when value changes
 * @param {boolean} [props.disabled=false] - Whether the switch is disabled
 * @param {string} [props.label] - Label displayed next to the switch
 *
 * @returns {JSX.Element}
 */
export default function Switch({
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  label
}) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isControlled = checked !== undefined;
  const value = isControlled ? checked : internalChecked;

  /**
   * Toggles the switch value
   */
  const toggle = () => {
    if (disabled) return;

    const newValue = !value;

    if (!isControlled) {
      setInternalChecked(newValue);
    }

    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <label className={`switch ${disabled ? "switch-disabled" : ""}`}>
      <input
        type="checkbox"
        checked={value}
        onChange={toggle}
        disabled={disabled}
      />

      <span className="switch-slider"></span>

      {label && <span className="switch-label">{label}</span>}
    </label>
  );
}