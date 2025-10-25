import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../App.css";
import "../vertebrates.css"; 
import VertebratesAnimalList from "../components/VertebratesAnimalList";

export default function VertebratesPage() {
  return (
    <>
      <Header />
      <main style={{ display: "flex", gap: "20px", padding: "20px" }}>
        {/* <AsideAccordion /> */}
        <div style={{ flex: 1 }}>
          <article>
            <h2>Хребетні</h2>
            <p>
              Хребе́тні (Vertebrata) — підтип хордових тварин, що виділяється наявністю 
              кісткового хребта. Разом з комахами, ця група тварин домінує на суші і у воді. 
              Решту тварин інколи об'єднують в несистематичну групу безхребетні.
            </p>
          </article>
          <VertebratesAnimalList />
        </div>
      </main>
      <Footer />
    </>
  );
}
