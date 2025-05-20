import Lottie from 'lottie-react';
import welcomeAnim from '../assets/Welcome.json';

function Welcome() {
  return (
    <div className="w-full h-screen bg-gradient-to-r from-[#cbe3ff] to-[#8bb5f9] flex flex-col md:flex-row items-center justify-between gap-10 p-6 md:p-12 rounded-3xl shadow-lg">

      {/* Left Section: Text */}
      <div className="flex-1 text-center md:text-left space-y-4">
        <p className="text-gray-700 text-xl md:text-2xl font-semibold tracking-wide">
          स्वागतं-कुरुत
        </p>
        <p className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-indigo-500 to-purple-600 text-transparent bg-clip-text leading-tight">
          यत् भावो
        </p>
        <p className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-indigo-500 to-purple-600 text-transparent bg-clip-text leading-tight">
          तत् भवति।
        </p>
        <hr className="w-28 border-t-2 border-indigo-500 mx-auto md:mx-0 mt-2" />
      </div>

      {/* Right Section: Lottie */}
      <div className="flex-1 flex justify-center items-center h-full">
        <Lottie animationData={welcomeAnim} loop={true} className="w-full h-full" />
      </div>
    </div>
  );
}

export default Welcome;
