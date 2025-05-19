import Lottie from 'lottie-react';
import welcomeAnim from '../assets/Welcome.json';

export default function Welcome() {
  return (
    <div className="bg-[#cddde3] w-full max-h-[45vh] py-4 px-6 md:px-20 flex items-center justify-between gap-6">
      
      {/* Left: Image Grid with Custom Corners */}
      <div className="grid grid-cols-2 gap-4">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          alt="1"
          className="w-28 h-28 object-cover rounded-tl-[60px]"
        />
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          alt="2"
          className="w-28 h-28 object-cover rounded-tr-[60px]"
        />
        <img
          src="https://images.unsplash.com/photo-1518837695005-2083093ee35b"
          alt="3"
          className="w-28 h-28 object-cover rounded-bl-[60px]"
        />
        <img
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
          alt="4"
          className="w-28 h-28 object-cover rounded-br-[60px]!"
        />
      </div>

      {/* Center: Title and Text */}
      <div className="flex flex-col items-center text-center px-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-black mb-1">ADHYAAY</h1>
        <p className="text-gray-800 text-base md:text-lg font-medium mb-1">स्वागतं-कुरुत</p>
        <div className="text-purple-700 text-lg md:text-xl font-semibold space-y-1 mb-2 leading-snug">
          <p>यत् भावो</p>
          <p>तत् भवति।</p>
        </div>
        <hr className="w-20 border-t border-gray-400 mt-1" />
      </div>

      {/* Right: Lottie Animation */}
      <div className="h-[180px] md:h-[200px] aspect-auto">
        <Lottie animationData={welcomeAnim} loop={true} />
      </div>
    </div>
  );
}
