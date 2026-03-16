import { useState } from "react";
import "./Slider.css";

export default function Slider({
  min = 0,
  max = 100,
  step = 1,
  value,
  onChange,
  showValue = true
}) {
  const [internalValue, setInternalValue] = useState(value ?? min);

  const current = value !== undefined ? value : internalValue;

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