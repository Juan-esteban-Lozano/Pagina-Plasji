// src/components/Carousel.jsx
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Carousel({ images }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    arrows: true,
    fade: true, // transición más suave
  };

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index} style={{ height: "100vh" }}>
            <img
              src={img}
              alt={`Producto ${index + 1}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover", // mantiene proporción
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default Carousel;
