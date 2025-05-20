  import React from 'react';
  import Lottie from 'lottie-react';
  import talkingAnim from '../assets/Talking.json'; // Adjust path if needed

  export default function TalkToCounsellor() {
    return (
      <div className="bg-gradient-to-r from-[#cbe3ff] to-[#8bb5f9] rounded-3xl p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10 shadow-lg">
        
        {/* Left Section: Lottie Animation */}
        <div className="flex-1 max-w-md">
          <Lottie animationData={talkingAnim} loop={true} />
        </div>

        {/* Right Section: Text Content */}
        <div className="flex-1 text-gray-800 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-700">
            Talk to Counsellor
          </h2>

          <p className="text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
            veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
            commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
            velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
            laborum.
          </p>
          <p className="text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tristique
            tellus facilisis ante tristique, scelerisque sagittis arcu imperdiet. In id
            volutpat ante.
          </p>
          <button className="bg-blue-900 text-white font-semibold px-6 py-2 rounded-lg transform transition-transform duration-300 hover:scale-105">
          Know more..
          </button>
        </div>
      </div>
    );
  }
