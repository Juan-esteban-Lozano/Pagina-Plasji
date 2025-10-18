import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        padding: "1rem 2rem",
        backgroundColor: scrolled ? "#222" : "black",
        color: "white",
        transition: "0.3s",
        zIndex: 1000,
        boxShadow: scrolled ? "0px 2px 10px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        {/* Logo y nombre */}
        <div style={{ fontWeight: "bold", fontSize: "1.2rem", display: "flex", alignItems: "center" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Envases Plasji
          </Link>
          <span style={{ color: "#fff", marginLeft: "1rem", marginRight: "2rem" }}>|</span>
        </div>

        {/* Links */}
        <ul
          style={{
            display: "flex",
            gap: "2rem",
            listStyle: "none",
            margin: 0,
            flexWrap: "wrap", // Ajusta para que no se salga de la pantalla
          }}
        >
          <li>
            <Link style={linkStyle} to="/">Inicio</Link>
          </li>
          <li>
            <Link style={linkStyle} to="/Nosotros">Nosotros</Link>
          </li>
          <li>
            <Link style={linkStyle} to="/Catalogo">Catálogo</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
  transition: "0.3s",
};

export default Navbar;
