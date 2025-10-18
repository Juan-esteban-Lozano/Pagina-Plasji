import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import Slider from "react-slick";
import Nosotros from "./components/Nosotros";
import Catalogo from "./components/Catalogo";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <img src="/tecno.webp" alt="Cargando..." />
      </div>
    );
  }

  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/Nosotros" element={<Nosotros />} />
          <Route path="/Catalogo" element={<Catalogo />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

function Inicio() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    fade: true,
  };

  const images = [
    "/Producto1.png",
    "/Producto2.png",
    "/Producto3.png",
    "/Producto4.png",
    "/Producto5.png",
    "/Producto6.png",
    "/Producto7.png",
    "/Producto8.png",
    "/Producto9.png",
  ];

  return (
    <div className="inicio-container">
      <div className="left-panel">
        <img src="/Logo1.png" alt="Logo empresa" className="App-logo" />
        <p className="descripcion-extra">
          ¡Para envases seguros, cómodos y responsables, confía en <span className="highlight">Plasji</span>! Calidad y sustentabilidad en cada producto.
        </p>
      </div>
      <div className="right-panel">
        <Slider {...settings}>
          {images.map((src, i) => (
            <div key={i} className="slide-container">
              <img src={src} alt={`Producto ${i + 1}`} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default App;
