import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import IndexPage from "./pages/IndexPage";
import VertebratesPage from "./pages/VertebratesPage";
import InvertebratesPage from "./pages/InvertebratesPage";
import FeedbackPage from "./pages/FeedbackPage";
import Header from "./components/Header";
import SnowEffect from "./components/SnowEffect";

function App() {
  return (
    <Router>
      {/* <SnowEffect /> */}
      <Header />

      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/vertebrates" element={<VertebratesPage />} />
        <Route path="/invertebrates" element={<InvertebratesPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
      </Routes>
    </Router>
  );
}

export default App;
