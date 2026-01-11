/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useState, useRef, useEffect } from "react";
 
import { motion } from "framer-motion";

// Define the structure (interface) for a single slide object
interface SlideData {
  id: number;
  src: string;
  alt: string;
}

// Define the array of slide data using the interface
const slides: SlideData[] = [
  {
    id: 1,
    src: "https://i.postimg.cc/zX42Pmp6/image16.jpg",
    alt: "Chat screenshot showing quotation and pricing details.",
  },
  {
    id: 2,
    src: "https://i.postimg.cc/zX42Pmp6/image16.jpg",
    alt: "Chat screenshot showing payment transaction and thanks.",
  },
  {
    id: 3,
    src: "https://i.postimg.cc/2SzLYyHS/image11.jpg",
    alt: "Chat screenshot showing invoice correction and final thanks.",
  },
];

const HomeownersTrustSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);

  const goToSlide = (index: number) => {
    const i = (index + slides.length) % slides.length;
    setCurrentSlide(i);
  };

  const nextSlide = () => goToSlide(currentSlide + 1);
  const prevSlide = () => goToSlide(currentSlide - 1);

  // Autoplay
  // autoplay
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 4000);
    return () => clearInterval(id);
  }, [isPaused, currentSlide]);

  // Touch handlers for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) nextSlide();
    else prevSlide();
  };

  // Apply transform when currentSlide changes
  useEffect(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    track.style.transition = "transform 500ms ease";
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
  }, [currentSlide]);

  // keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentSlide, nextSlide, prevSlide]);

  return (
    <motion.div
      className="flex w-full justify-center bg-white py-12 md:py-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <h2 className="mb-10 text-center text-2xl font-bold text-[#1A4B9F] md:mb-12 md:text-3xl">
          Why Homeowners Trust Us
        </h2>

        {/* --- Slider/Gallery Container --- */}
        {/* Relative positioning is needed for the control buttons */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              ref={trackRef}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="flex w-full"
              role="listbox"
              aria-label="Homeowner testimonials slider"
              style={{
                width: `${slides.length * 100}%`,
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {slides.map((slide: SlideData, index: number) => (
                <div
                  key={slide.id}
                  className={`relative w-full shrink-0 overflow-hidden rounded-lg shadow-xl slide-width`}
                  id={`slide-${index}`}
                  role="option"
                  aria-selected={currentSlide === index ? "true" : "false"}
                >
                  <div className="relative h-64 w-full md:h-56">
                    <img
                      src={slide.src}
                      alt={slide.alt}
                       
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls (desktop) */}
          <div className="hidden md:block">
            <button
              onClick={prevSlide}
              className="absolute top-1/2 -left-9 -translate-y-1/2 transform rounded-full bg-white p-2 text-[#1A4B9F] shadow-lg transition hover:bg-gray-100"
              aria-label="Previous Slide"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                ></path>
              </svg>
            </button>

            <button
              onClick={nextSlide}
              className="absolute top-1/2 -right-9 -translate-y-1/2 transform rounded-full bg-white p-2 text-[#1A4B9F] shadow-lg transition hover:bg-gray-100"
              aria-label="Next Slide"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Pagination Indicators */}
        <div className="mt-6 flex justify-center space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`block h-2.5 w-2.5 rounded-full transition-colors ${
                index === currentSlide
                  ? "bg-[#1c398e]"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default HomeownersTrustSlider;
