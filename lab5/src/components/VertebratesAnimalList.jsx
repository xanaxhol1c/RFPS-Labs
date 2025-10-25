import React, { useState } from "react";

const animals = [
  { name: "Карась сріблястий", img: "carrasium.jpg", desc: "прісноводна риба родини коропових. Живе в озерах та ставках.", author: "Іван Петренко" },
  { name: "Зелена жаба", img: "amphibian.jpg", desc: "земноводна тварина, поширена в Європі та Азії. Відома гучним кумканням.", author: "Олена Коваленко" },
  { name: "Ящірка прудка", img: "lizard.jpg", desc: "невеликий представник рептилій, живе на луках та в степах.", author: "Андрій Савчук" },
  { name: "Беркут", img: "eagle.jpg", desc: "один із найбільших хижих птахів, символ сили та волі. Населяє гори та степи.", author: "Марія Литвин" },
  { name: "Вовк сірий", img: "wolf.jpeg", desc: "хижак, відомий колективним полюванням у зграях. Має велике поширення у світі.", author: "Дмитро Гончар" },
];

export default function VertebratesAnimalList() {
  const [search, setSearch] = useState("");

  const filteredAnimals = animals.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <section>
      <h3>Представники хребетних</h3>
      <div id="search-container" style={{ marginBottom: "15px" }}>
        <label htmlFor="search-input"><b>Пошук:</b></label>
        <input
          id="search-input"
          type="text"
          placeholder="Введіть назву тварини..."
          style={{ padding: "5px", marginLeft: "10px", width: "200px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <ul>
        {filteredAnimals.map((animal, idx) => (
          <li key={idx}>
            <img src={`/assets/vertables/${animal.img}`} alt={animal.name} />
            <p>
              <b>{animal.name}</b> — {animal.desc}
              <br /><br />
              <i>Автор: {animal.author}</i>
            </p>
          </li>
        ))}
      </ul>
      <div style={{ marginTop: "20px" }}>
        <a href="/">
          <button className="go-back-btn">На головну сторінку</button>
        </a>
      </div>
    </section>
  );
}
