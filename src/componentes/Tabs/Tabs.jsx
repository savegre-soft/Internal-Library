import { useState } from "react";
import "./Tabs.css";

/**
 * @typedef {Object} TabItem
 * @property {string} label - Text displayed in the tab header
 * @property {React.ReactNode} content - Content displayed when the tab is active
 */

/**
 * Tabs component for switching between different content panels.
 *
 * @component
 * @param {Object} props - Component props
 * @param {TabItem[]} [props.tabs=[]] - Array of tab definitions
 * @param {number} [props.defaultTab=0] - Index of the initially active tab
 *
 * @returns {JSX.Element}
 */
export default function Tabs({
  tabs = [],
  defaultTab = 0
}) {
  const [active, setActive] = useState(defaultTab);

  return (
    <div className="tabs">

      <div className="tabs-header" role="tablist">
        {tabs.map((tab, index) => (
          <button
            key={index}
            role="tab"
            aria-selected={active === index}
            className={`tabs-button ${active === index ? "active" : ""}`}
            onClick={() => setActive(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tabs-content" role="tabpanel">
        {tabs[active]?.content}
      </div>

    </div>
  );
}