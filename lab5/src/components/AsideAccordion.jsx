import React, { useState } from "react";

export default function AsideAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    { title: "Хребетні", content: "Хребетні — підтип хордових, що мають кістковий хребет. Включає риб, амфібій, рептилій, птахів та ссавців." },
    { title: "Безхребетні", content: "Безхребетні не мають хребта і включають комах, молюсків, коралів, павукоподібних та інші групи тварин." },
  ];

  return (
    <aside id="accordion" style={{ width: "250px" }}>
      <h3>Короткий опис тем</h3>
      {items.map((item, idx) => (
        <div key={idx} className="accordion-item">
          <button
            className="accordion-header"
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
          >
            {item.title}
          </button>
          <div className={`accordion-content ${openIndex === idx ? "open" : ""}`}>
            <p>{item.content}</p>
          </div>
        </div>
      ))}
    </aside>
  );
}
