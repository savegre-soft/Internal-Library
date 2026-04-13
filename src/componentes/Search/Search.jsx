import { useState, useEffect } from "react";
import "./Search.css";

/**
 * @typedef {"manual" | "dynamic"} SearchMode
 */

/**
 * Search component with manual submit or debounced dynamic search.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.placeholder="Search..."] - Placeholder text for the input
 * @param {SearchMode} [props.mode="manual"] - Search mode ("manual" or "dynamic")
 * @param {number} [props.debounce=400] - Debounce time in milliseconds (used in dynamic mode)
 * @param {(value: string) => void} [props.onSearch] - Callback triggered when search is executed
 *
 * @returns {JSX.Element}
 */
export default function Search({
  placeholder = "Search...",
  mode = "manual", // "manual" | "dynamic"
  debounce = 400,
  onSearch
}) {
  const [value, setValue] = useState("");

  /**
   * Handles debounced search in dynamic mode
   */
  useEffect(() => {
    if (mode !== "dynamic") return;

    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(value);
      }
    }, debounce);

    return () => clearTimeout(timer);

  }, [value, mode, debounce, onSearch]);

  /**
   * Handles manual submit
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "manual" && onSearch) {
      onSearch(value);
    }
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        type="search"
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      {mode === "manual" && (
        <button
          type="submit"
          className="search-button"
        >
          Search
        </button>
      )}
    </form>
  );
}