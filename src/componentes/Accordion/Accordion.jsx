import { useState } from "react";
import "./Accordion.css";

/**
 * @typedef {Object} AccordionItem
 * @property {string} title - Title displayed in the accordion header
 * @property {React.ReactNode} content - Content displayed when the item is expanded
 */

/**
 * Accordion component for displaying collapsible content sections.
 *
 * @component
 * @param {Object} props - Component props
 * @param {AccordionItem[]} [props.items=[]] - List of accordion items
 *
 * @returns {JSX.Element}
 */
export default function Accordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  /**
   * Toggles the open/close state of an accordion item
   * @param {number} index - Index of the clicked item
   */
  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <div className="accordion-item" key={index}>
          <button
            className="accordion-header"
            onClick={() => toggle(index)}
          >
            {item.title}
            <span className="accordion-icon">
              {openIndex === index ? "-" : "+"}
            </span>
          </button>

          {openIndex === index && (
            <div className="accordion-content">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}