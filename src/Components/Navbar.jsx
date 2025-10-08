import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const alternarMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to={"/"} className="logo">
          SafeWork Training
        </Link>

        <button className="menu-alternar" onClick={alternarMenu} aria-label="Abrir menú">
          ☰
        </button>

        <ul className={`nav-links ${menuOpen ? "open": ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Inicio</Link></li>
          <li><Link to="/modulos" onClick={() => setMenuOpen(false)}>Módulos</Link></li>
          <li><Link to="/examen-final" onClick={() => setMenuOpen(false)}>Evaluación Final</Link></li>
        </ul>
      </div>

    </nav>
  );
}


