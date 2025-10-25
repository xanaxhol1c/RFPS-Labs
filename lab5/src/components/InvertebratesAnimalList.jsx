import React, { useState } from "react";

const animals = [
  { name: "Метелик адмірал", img: "butterfly.jpg", desc: "Відомий яскравим забарвленням крил, поширений у Європі та Азії.", author: "Ірина Шевченко" },
  { name: "Хрестовик", img: "spider.jpg", desc: "Павук, що плете характерні круглі павутини. Живиться комахами.", author: "Максим Дяченко" },
  { name: "Виноградний равлик", img: "snails.jpg", desc: "Молюск, що мешкає у вологих місцях. Відомий своєю спіралеподібною мушлею.", author: "Ганна Поліщук" },
  { name: "Аурелія", img: "jellyfish.jpg", desc: "Прозора медуза, що живе в морях та океанах. Має пульсуючі рухи.", author: "Олександр Кравчук" },
  { name: "Мураха чорна", img: "ant.jpg", desc: "Соціальна комаха, що живе у великих колоніях і будує складні мурашники.", author: "Наталія Сидоренко" },
];


export default function InvertebratesAnimalList() {
  const [search, setSearch] = useState("");

  const filteredAnimals = animals.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <section>
      <h3>Представники безхребетних</h3>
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
            <img src={`/assets/invertables/${animal.img}`} alt={animal.name} />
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
