import { useState } from "react";
import "./Switch.css";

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