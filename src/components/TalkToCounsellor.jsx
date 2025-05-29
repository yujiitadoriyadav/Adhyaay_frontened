  import React from 'react';
  import { useNavigate } from 'react-router-dom';
  import Lottie from 'lottie-react';
  import talkingAnim from '../assets/Talking.json'; // Adjust path if needed

  export default function TalkToCounsellor() {
    const navigate =useNavigate();
    return (
      <div className="bg-gradient-to-r from-[#cbe3ff] to-[#8bb5f9] rounded-3xl p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10 shadow-lg">
        
        {/* Left Section: Lottie Animation */}
        <div className="flex-1 max-w-md">
          <Lottie animationData={talkingAnim} loop={true} />
        </div>

        {/* Right Section: Text Content */}
        <div className="flex-1 text-gray-800 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-700 mt-0 md:mt-[-20px]">
            Talk to Counsellor
          </h2>

          <p className="text-bold leading-relaxed">
            There are times when you might need more than a friendly chat, and that's okay. We have trained counsellors available for one-on-one and group counselling sessions. They're here to offer professional support when you need it.
          </p>
          <p className="text-bold leading-relaxed">
            Remember, seeking help is a sign of strength, not weakness. Everyone encounters challenges in life, and getting support can make a huge difference in how you cope and grow. Our counsellors are trained to guide you through difficult emotions and help you develop healthy coping strategies.
          </p>
          <button
           onClick={()=>navigate('/counsellor-info')} 
           className="bg-blue-900 text-white font-semibold px-6 py-2 rounded-lg transform transition-transform duration-300 hover:scale-105">
          Know more..
          </button>
        </div>
      </div>
    );
  }
