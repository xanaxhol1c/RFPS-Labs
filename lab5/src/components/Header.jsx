import { Link } from "react-router-dom";
import "../App.css";

export default function Header() {
  return (
    <header>
      <a href="/">
        <img
          id="animalLogo"
          src="/assets/index/animal_encyclopedia_logo_white.png"
          alt="Логотип енциклопедії тварин"
        />
      </a>
      <span>
        <h1>Енциклопедія тварин світу</h1>
        <p>
          Це унікальна збірка знань про тварин нашої планети, яку може
          досліджувати кожен.
        </p>
      </span>

      {/* Навігація всередині хедера */}
      <nav className="main-nav">
        <Link to="/" className="nav-link">
          Головна
        </Link>
        <Link to="/vertebrates" className="nav-link">
          Хребетні
        </Link>
        <Link to="/invertebrates" className="nav-link">
          Безхребетні
        </Link>
        <Link to="/feedback" className="nav-link">
          Зворотній зв’язок
        </Link>
      </nav>
    </header>
  );
}
