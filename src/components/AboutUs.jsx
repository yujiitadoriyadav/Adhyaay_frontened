import Lottie from 'lottie-react';
import meditationAnim from '../assets/meditation.json'; // adjust path as needed

export default function AboutUs() {
  return (
    <div className="bg-gradient-to-r from-sky-200 via-sky-400 to-blue-500
 rounded-3xl p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10 shadow-lg">
      
      {/* Left Section */}
      <div className="flex-1 space-y-5">
        <h2 className="text-4xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-400">About Us</h2>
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
