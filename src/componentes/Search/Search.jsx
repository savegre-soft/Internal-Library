import { useState, useEffect } from "react";
import "./Search.css";

export default function Search({
  placeholder = "Search...",
  mode = "manual", // "manual" | "dynamic"
  debounce = 400,
  onSearch
}) {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (mode !== "dynamic") return;

    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(value);
      }
    }, debounce);

    return () => clearTimeout(timer);

  }, [value]);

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