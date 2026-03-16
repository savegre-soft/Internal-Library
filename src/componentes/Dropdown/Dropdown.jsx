import { useState } from "react";
import "./Dropdown.css";

export default function Dropdown({
  options = [],
  placeholder = "Seleccionar",
  onChange
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleSelect = (option) => {
    setSelected(option);
    setOpen(false);
    onChange && onChange(option);
  };

  return (
    <div className="dropdown">
      <button
        className="dropdown-toggle"
        onClick={() => setOpen(!open)}
      >
        {selected ? selected.label : placeholder}
      </button>

      {open && (
        <ul className="dropdown-menu">
          {options.map((option, index) => (
            <li
              key={index}
              className="dropdown-item"
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}