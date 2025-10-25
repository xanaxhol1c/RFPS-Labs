import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FeedbackForm from "../components/FeedbackForm";
import "../App.css";

export default function FeedbackPage() {
  return (
    <>
      <Header />
      <main style={{ padding: "20px", marginTop: "140px" }}>
        <h2 style={{marginTop: "35px" }}>Зворотній зв’язок</h2>
        <FeedbackForm />
      </main>
      <Footer />
    </>
  );
}
