import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Accordion.css";

/**
 * @typedef {Object} AccordionItem
 * @property {string} title
 * @property {React.ReactNode} content
 */

/**
 * Accordion component with animation support
 */
export default function Accordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div className="accordion-item" key={index}>
            <button
              className="accordion-header"
              onClick={() => toggle(index)}
            >
              {item.title}

              <span className="accordion-icon">
                {isOpen ? "−" : "+"}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  className="accordion-content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <div className="accordion-inner">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}