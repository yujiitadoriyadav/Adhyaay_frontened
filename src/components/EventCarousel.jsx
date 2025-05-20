import React, { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import event1 from "../assets/event1.png";
import event2 from "../assets/event2.png";
import event3 from "../assets/event3.png";
import event4 from "../assets/event4.png";
import event5 from "../assets/event5.png";

const images = [event1, event2, event3, event4, event5];

const EventCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);
  const length = images.length;

  const handleNext = () => {
    setFade(false);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % length);
      setFade(true);
    }, 200);
  };

  const handlePrev = () => {
    setFade(false);
    setTimeout(() => {
      setCurrent((prev) => (prev - 1 + length) % length);
      setFade(true);
    }, 200);
  };

  useEffect(() => {
    const timer = setInterval(handleNext, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-r from-[#cbe3ff] to-[#8bb5f9] rounded-3xl p-6 md:p-12 flex flex-col items-center gap-10 shadow-lg relative">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-400 text-center">
        ADHYAAY-EVENTS
      </h1>

      {/* Carousel Image */}
      <div className="relative w-full max-w-5xl h-[400px] flex justify-center items-center">
        <img
          src={images[current]}
          alt={`Slide ${current}`}
          className={`rounded-3xl w-[700px] h-[400px] object-cover transition-opacity duration-500 ${
            fade ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Controls with Dots in Center and Arrows on Sides */}
      <div className="flex items-center justify-center gap-6 mt-4">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className="text-white bg-gradient-to-b from-blue-700 to-blue-400 hover:scale-110 transition-transform duration-300 shadow-lg rounded-full p-4 text-2xl"
        >
          <FaArrowLeft />
        </button>

        {/* Pagination Dots */}
        <div className="flex gap-2">
          {images.map((_, index) => (
            <span
              key={index}
              className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                index === current ? "bg-blue-600" : "bg-gray-400"
              }`}
            ></span>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className="text-white bg-gradient-to-b from-blue-700 to-blue-400 hover:scale-110 transition-transform duration-300 shadow-lg rounded-full p-4 text-2xl"
        >
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default EventCarousel;
