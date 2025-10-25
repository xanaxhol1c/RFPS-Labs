import React, { useEffect } from "react";
import "../index.css";

const SnowEffect = () => {
  useEffect(() => {
    const snowContainer = document.querySelector(".snow-container");
    const title = document.querySelector("header h1");

    // перевірка, що елементи існують
    if (!snowContainer || !title) return;

    const titleFontSize = parseFloat(getComputedStyle(title).fontSize);
    const minSnowflakeSize = titleFontSize * 2.2;

    function createSnowflake() {
      const snowflake = document.createElement("span");
      snowflake.classList.add("snowflake");
      snowflake.textContent = "❄️";

      const startY = Math.random() * 100;
      const endY = startY + (Math.random() * 20 - 10);
      const size = minSnowflakeSize + Math.random() * 10;
      const duration = 4 + Math.random() * 6;

      snowflake.style.setProperty("--startY", `${startY}vh`);
      snowflake.style.setProperty("--endY", `${endY}vh`);
      snowflake.style.fontSize = `${size}px`;
      snowflake.style.animationDuration = `${duration}s`;

      snowContainer.appendChild(snowflake);

      setTimeout(() => snowflake.remove(), duration * 1000);
    }

    const interval = setInterval(createSnowflake, 900);
    return () => clearInterval(interval);
  }, []); // ← запускається лише після монтування

  return <div className="snow-container"></div>;
};

export default SnowEffect;
