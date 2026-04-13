import { useState } from "react";
import "./Slider.css";

/**
 * Slider component for selecting a numeric value within a range.
 *
 * Supports both controlled and uncontrolled modes.
 *
 * @component
 * @param {Object} props - Component props
 * @param {number} [props.min=0] - Minimum value
 * @param {number} [props.max=100] - Maximum value
 * @param {number} [props.step=1] - Step increment
 * @param {number} [props.value] - Controlled value
 * @param {(value: number) => void} [props.onChange] - Callback triggered when value changes
 * @param {boolean} [props.showValue=true] - Whether to display the current value
 *
 * @returns {JSX.Element}
 */
export default function Slider({
  min = 0,
  max = 100,
  step = 1,
  value,
  onChange,
  showValue = true
}) {
  const [internalValue, setInternalValue] = useState(value ?? min);

  /**
   * Current value (controlled or uncontrolled)
   * @type {number}
   */
  const current = value !== undefined ? value : internalValue;

  /**
   * Handles slider value change
   * @param {React.ChangeEvent<HTMLInputElement>} e
   */
  const handleChange = (e) => {
    const val = Number(e.target.value);

    if (value === undefined) {
      setInternalValue(val);
    }

    if (onChange) {
      onChange(val);
    }
  };

  return (
    <div className="slider">
      <input
        type="range"
        className="slider-input"
        min={min}
        max={max}
        step={step}
        value={current}
        onChange={handleChange}
      />

      {showValue && (
        <span className="slider-value">{current}</span>
      )}
    </div>
  );
}