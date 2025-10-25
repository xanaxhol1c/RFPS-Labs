import React, { useState } from "react";
import "../App.css"; // або свій CSS файл

export default function FeedbackForm() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    age: "",
    education: "повна",
    purpose: "співпраця",
    details: "",
    consent: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Відправлені дані:", formData);
    alert("Дякуємо! Ваше повідомлення надіслано.");
    // тут можна додати API виклик
  };

  const handleReset = () => {
    setFormData({
      fullname: "",
      email: "",
      age: "",
      education: "повна",
      purpose: "співпраця",
      details: "",
      consent: false,
    });
  };

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <fieldset style={{ marginTop: "50px" }}>
        <legend>Персональна інформація</legend>

        <p>
          <label htmlFor="fullname">Прізвище та ім’я:</label><br />
          <input
            type="text"
            id="fullname"
            name="fullname"
            value={formData.fullname}
            onChange={handleChange}
            required
          />
        </p>

        <p>
          <label htmlFor="email">E-mail:</label><br />
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </p>

        <p>
          <label htmlFor="age">Вік:</label><br />
          <input
            type="number"
            id="age"
            name="age"
            min="1"
            max="100"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </p>

        <p>
          <label htmlFor="education">Освіта:</label><br />
          <select
            id="education"
            name="education"
            value={formData.education}
            onChange={handleChange}
            required
          >
            <option value="повна">Повна</option>
            <option value="неповна">Неповна</option>
            <option value="вища">Вища</option>
            <option value="професійна">Професійна</option>
          </select>
        </p>
      </fieldset>

      <p>
        <label htmlFor="purpose">Мета зворотнього зв’язку:</label><br />
        <select
          id="purpose"
          name="purpose"
          value={formData.purpose}
          onChange={handleChange}
          required
        >
          <option value="співпраця">Співпраця</option>
          <option value="порушення">Скарга на порушення права власності</option>
          <option value="пропозиція">Пропозиція</option>
          <option value="помилка">Наявність помилки</option>
        </select>
      </p>

      <p style={{ position: "relative", display: "inline-block" }}>
        <label htmlFor="details">Детально:</label><br />
        <textarea
          id="details"
          name="details"
          rows="5"
          cols="40"
          maxLength="500"
          style={{ maxWidth: "400px", maxHeight: "150px" }}
          value={formData.details}
          onChange={handleChange}
          required
        />
        <span className="tooltip">
          Ваша думка для нас важлива! Конкретизуйте мету звернення, будь ласка
        </span>
      </p>

      <p>
        <input
          type="checkbox"
          id="consent"
          name="consent"
          checked={formData.consent}
          onChange={handleChange}
          required
        />
        <label htmlFor="consent">
          Я погоджуюся на обробку моїх персональних даних
        </label>
      </p>

      <p>
        <button type="submit">Відправити</button>
        <button type="reset">Очистити</button>
      </p>
    </form>
  );
}
