import { useState } from "react";
import "./Dropdown.css";

/**
 * @typedef {Object} DropdownOption
 * @property {string} label - Text displayed for the option
 * @property {any} value - Value associated with the option
 */

/**
 * Dropdown component for selecting a single option from a list.
 *
 * @component
 * @param {Object} props - Component props
 * @param {DropdownOption[]} [props.options=[]] - List of selectable options
 * @param {string} [props.placeholder="Seleccionar"] - Placeholder text when no option is selected
 * @param {(option: DropdownOption) => void} [props.onChange] - Callback triggered when an option is selected
 *
 * @returns {JSX.Element}
 */
export default function Dropdown({
  options = [],
  placeholder = "Seleccionar",
  onChange
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  /**
   * Handles option selection
   * @param {DropdownOption} option
   */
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