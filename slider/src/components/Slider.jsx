import { useState, useEffect } from "react";
import "./Slider.css";
import Slide from "./Slide";

function getSliderImages(name) {
  return `/assets/${name}.jpeg`;
}

function Slider() {
  const slides = [
    "img-1",
    "img-3",
    "img-4",
    "img-5",
    "img-6",
    "img-7",
    "img-8",
    "img-9",
    "img-10",
    "img-11",
    "img-12",
    "img-13",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleSlides, setVisibleSlides] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Responsiveness

  useEffect(() => {
    const updateVisibleSlides = () => {
      if (window.innerWidth >= 1024) setVisibleSlides(5);
      else if (window.innerWidth >= 768) setVisibleSlides(3);
    };
    updateVisibleSlides();
    window.addEventListener("resize", updateVisibleSlides);
  }, []);

  // Auto-Play

  useEffect(() => {
    if (isPaused) return;
    let autoplay = setInterval(() => {
      setCurrentIndex((currentIndex) =>
        currentIndex >= slides.length - visibleSlides ? 0 : currentIndex + 1
      );
    }, 2000);
    return () => clearInterval(autoplay);
  }, [slides.length, visibleSlides, isPaused]);

  // Button Controls

  const prev = () => {
    setCurrentIndex((currentIndex) =>
      currentIndex === 0 ? slides.length - visibleSlides : currentIndex - 1
    );
  };
  const next = () => {
    setCurrentIndex((currentIndex) =>
      currentIndex === slides.length - visibleSlides ? 0 : currentIndex + 1
    );
  };

  return (
    <div
      className="slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="slider-track"
        style={{
          transform: `translateX(-${(currentIndex * 100) / visibleSlides}%)`,
          transition: "transform 0.5s ease-in-out",
        }}
      >
        {slides.map((name, index) => (
          <Slide key={index} image={getSliderImages(name)} />
        ))}
      </div>
      <button className="btn prev" onClick={prev}>
        <i className="fas fa-chevron-left"></i>
      </button>
      <button className="btn next" onClick={next}>
        <i className="fas fa-chevron-right"></i>
      </button>
    </div>
  );
}

export default Slider;
