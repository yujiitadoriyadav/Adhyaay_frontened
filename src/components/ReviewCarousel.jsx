import React, { useState, useEffect } from 'react';
import ReviewCard from './ReviewCard';
import Lottie from 'lottie-react';
import reviewAnimation from '../assets/Review.json';

const reviews = [
  {
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'So thoughtful and wise, and vulnerable in sharing her own challenges with me. Dani is wonderful!',
    name: 'Anette Black',
    title: 'Director, Producer',
  },
  {
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    text: 'The support was amazing and truly made a difference in my personal journey!',
    name: 'Sarah J.',
    title: 'Designer',
  },
  {
    image: 'https://randomuser.me/api/portraits/men/44.jpg',
    text: 'Very insightful and understanding! Highly recommend.',
    name: 'Michael S.',
    title: 'Developer',
  },
  {
    image: 'https://randomuser.me/api/portraits/women/74.jpg',
    text: 'Dani gave me the courage to face my fears and step forward confidently.',
    name: 'Olivia R.',
    title: 'Writer',
  },
  {
    image: 'https://randomuser.me/api/portraits/men/76.jpg',
    text: 'Incredible empathy and wisdom. Felt very supported.',
    name: 'John P.',
    title: 'Photographer',
  },
  {
    image: 'https://randomuser.me/api/portraits/women/33.jpg',
    text: 'A very positive experience that helped me a lot!',
    name: 'Emily C.',
    title: 'Artist',
  },
];

function ReviewCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % reviews.length);
  };

  return (
    <div className="bg-gradient-to-r from-[#cbe3ff] to-[#8bb5f9] rounded-3xl p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10 shadow-lg">
      
      {/* Left Text + Animation Section */}
      <div className="flex flex-col items-center justify-center gap-4 md:w-1/2">
        <div className="text-4xl md:text-5xl font-extrabold text-center leading-tight">
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-400">WHAT</p>
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-400">OUR</p>
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-400">STUDENTS SAY?</p>
        </div>
        <Lottie animationData={reviewAnimation} className="w-60 md:w-72" loop={true} />
      </div>

      {/* Review Card Section */}
      <div className="relative md:w-1/2 w-full">
        <ReviewCard {...reviews[current]} />

        {/* Navigation Arrows */}
        <div
          className="absolute top-1/2 left-0 transform -translate-y-1/2 text-3xl cursor-pointer text-gray-600 hover:text-black"
          onClick={handlePrev}
        >
          ←
        </div>
        <div
          className="absolute top-1/2 right-0 transform -translate-y-1/2 text-3xl cursor-pointer text-gray-600 hover:text-black"
          onClick={handleNext}
        >
          →
        </div>
      </div>
    </div>
  );
}

export default ReviewCarousel;
