import { useNavigate } from 'react-router-dom';
import Lottie from 'lottie-react';
import counsellor from '../assets/counsellor_head.json';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaStethoscope, FaCalendarAlt } from 'react-icons/fa';

export default function CounsellorInfo() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200 text-gray-800 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6 shadow-sm bg-white">
        <div className="flex items-center space-x-2 text-blue-800 text-3xl font-bold tracking-wide">
          <FaStethoscope className="text-blue-700 h-6 w-6" />
          <span>ADHYAAY</span>
        </div>
        <nav className="flex items-center space-x-6">
          <button className="text-gray-700 hover:text-blue-700 font-medium">Services</button>
          <button className="text-gray-700 hover:text-blue-700 font-medium">Team</button>
          <button
            onClick={() => navigate('/appointment')}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-semibold transition"
          >
            <FaCalendarAlt className="text-white h-4 w-4" />
            Book Appointment
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between px-10 py-20">
        <div className="max-w-xl mb-10 lg:mb-0">
          <p className="uppercase tracking-widest text-sm text-gray-600">Highly Professional Counsellor</p>
          <h1 className="text-4xl font-bold mt-2">
            Welcome to <span className="text-blue-700">Dr.Adhyaay</span> Counsellor
          </h1>
          <p className="mt-4 text-gray-600 text-base">
            A way to enhance and relax your mind, to overcome and achieve the greatness.
          </p>
          <button
            onClick={() => navigate('/appointment')}
            className="mt-6 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold text-sm transition"
          >
            <FaCalendarAlt className="text-white h-4 w-4" />
            Book Appointment
          </button>
        </div>
        <div className="w-[420px] h-[420px]">
          <Lottie animationData={counsellor} loop />
        </div>
      </section>

      {/* Services */}
      <section className="text-center py-16 bg-white rounded-t-3xl shadow-inner">
        <h3 className="text-blue-700 text-sm uppercase tracking-widest mb-2">Our Services</h3>
        <h2 className="text-2xl font-bold text-gray-800 mb-10">What We Are Offering</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto px-4">
          {[
            { title: 'Therapy', highlight: false },
            { title: 'Remove Negative', highlight: true },
            { title: 'Relief Stress', highlight: false },
            { title: 'Exercise', highlight: false },
          ].map((service, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-xl shadow-md ${
                service.highlight
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-50 text-gray-800 hover:bg-blue-100'
              } transition duration-300`}
            >
              <div className="text-lg font-semibold mb-2">{service.title}</div>
              <p className="text-sm">
                Amet Minim Mollit Non Deserunt Ullamco Est Sit Aliqua Dolor Do Amet Sint.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Counsellors */}
      <section className="py-16 bg-gradient-to-b from-white to-blue-50">
        <h2 className="text-center text-2xl font-bold mb-4">Meet the Counsellors</h2>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          On Weekend UX, instructors from all over the world instruct millions of students. We offer the knowledge and abilities.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-4">
          {[...Array(4)].map((_, idx) => (
            <div key={idx} className="p-6 bg-white rounded-2xl shadow-md text-center hover:shadow-lg transition">
              <img
                src="https://via.placeholder.com/80"
                alt="Counsellor"
                className="mx-auto rounded-full mb-4"
              />
              <h3 className="font-semibold text-lg">Courtney Henry</h3>
              <p className="text-sm text-blue-600">Director, Analytics and Planning</p>
              <p className="text-sm text-gray-500 mt-1">Lead teams at Figma, Ink & Protocol Labs.</p>
              <div className="flex justify-center space-x-3 mt-4 text-blue-500">
                <FaFacebookF className="hover:text-blue-700 cursor-pointer" />
                <FaTwitter className="hover:text-blue-700 cursor-pointer" />
                <FaLinkedinIn className="hover:text-blue-700 cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
