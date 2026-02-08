import React, { useState, useEffect } from "react";
import offer from "./assets/offer.jpg";
import buy1 from "./assets/buy1.jpg";
import vege from "./assets/vege.jpg";
import "./OfferCarousel.css"; // ✅ Import purple-themed carousel styles

const OfferCarousel = () => {
  const images = [
    { src: offer, alt: "Fruits offer" },
    { src: buy1, alt: "Vegetables offer" },
    { src: vege, alt: "Bakery offer" },
  ];

  const [index, setIndex] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  const goToPrev = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="offer-carousel mx-auto">
      {/* Images */}
      {images.map((img, i) => (
        <img
          key={i}
          src={img.src}
          alt={img.alt}
          className={`carousel-image ${i === index ? "active" : ""}`}
        />
      ))}

      {/* Controls */}
      <button className="carousel-btn left" onClick={goToPrev}>
        prev
      </button>
      <button className="carousel-btn right" onClick={goToNext}>
        next
      </button>

      {/* Indicators */}
      <div className="carousel-indicators">
        {images.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            className={`indicator ${i === index ? "active" : ""}`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default OfferCarousel;
