import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../App.css";
import "../vertebrates.css";
import InvertebratesAnimalList from "../components/InvertebratesAnimalList";

export default function VertebratesPage() {
  return (
    <>
      <Header />
      <main style={{ display: "flex", gap: "20px", padding: "20px" }}>
        {/* <AsideAccordion /> */}
        <div style={{ flex: 1 }}>
          <article>
            <h2>Безхребетні</h2>
            <p>
              Безхребе́тні (Invertebrata) — група тварин, які не мають хребта. 
              До них належить понад 95% усіх видів тварин на планеті. 
              Вони надзвичайно різноманітні та поширені в усіх екосистемах світу.
            </p>
          </article>
          <InvertebratesAnimalList />
        </div>
      </main>
      <Footer />
    </>
  );
}
