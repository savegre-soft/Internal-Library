import { useState } from "react";
import "./Tabs.css";

export default function Tabs({
  tabs = [],
  defaultTab = 0
}) {
  const [active, setActive] = useState(defaultTab);

  return (
    <div className="tabs">

      <div className="tabs-header">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`tabs-button ${active === index ? "active" : ""}`}
            onClick={() => setActive(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tabs-content">
        {tabs[active]?.content}
      </div>

    </div>
  );
}