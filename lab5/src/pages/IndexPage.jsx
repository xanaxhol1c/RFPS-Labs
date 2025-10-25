import { Link } from "react-router-dom";
import Header from "../components/Header";
// import NavBar from "../components/NavBar";
import Aside from "../components/Aside";
import ArticleGoal from "../components/ArticleGoal";
import ArticleAbout from "../components/ArticleAbout";
import TableSection from "../components/TableSection";
import Footer from "../components/Footer";
import SnowEffect from "../components/SnowEffect";
import "../App.css";

function IndexPage() {
  return (
    <>
      <Header />
      <Aside />
      <ArticleGoal />
      <ArticleAbout />
      <TableSection />
      <Footer />
      <SnowEffect />
    </>
  );
}


export default IndexPage;
