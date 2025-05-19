import Lottie from 'lottie-react';
import meditationAnim from '../assets/meditation.json'; // adjust path as needed

export default function AboutUs() {
  return (
    <div className="bg-[#d8edf9] w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-10 gap-8">
      
      {/* Left Section */}
      <div className="flex-1 space-y-5">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#000080]">About Us</h2>
        <h3 className="text-2xl md:text-3xl font-bold text-black">
          <span className="text-[#FF9B00]">ADHYAAY </span>
          Providing The Best Opportunities To The Students In IIIT BHAGALPUR.
        </h3>
        <p className="text-gray-700 text-base leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
          veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
          velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
          cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id
          est laborum.
        </p>
      </div>

      {/* Right Section: Lottie Animation */}
      <div className="flex-1 w-full max-w-md">
        <Lottie animationData={meditationAnim} loop={true} />
      </div>
    </div>
  );
}
