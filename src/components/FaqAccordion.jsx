"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const FAQ_ANSWER = "Ratna's Kindergarten welcomes children between the ages of 2 to 6 years, with programs designed to meet the developmental needs of each age group";

export default function FaqAccordion({ items, initialOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(initialOpen);
  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <article className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
            <h3>
              <button type="button" aria-expanded={isOpen} onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                <span>{item.question}</span>
                <ChevronDown size={20} aria-hidden="true" />
              </button>
            </h3>
            {isOpen ? <div className="faq-answer">{item.answer || FAQ_ANSWER}</div> : null}
          </article>
        );
      })}
    </div>
  );
}
