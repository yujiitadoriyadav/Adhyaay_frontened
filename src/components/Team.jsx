import React from 'react';
import teamimage from '../assets/team-image.png';

const Team = () => {
  return (
    <div
      className="relative bg-cover bg-center h-[50vh] flex items-center px-6 md:px-20"
      style={{ backgroundImage: `url(${teamimage})` }}
    >
      <div className="bg-black bg-opacity-60 p-10 rounded-2xl shadow-xl max-w-sm text-white">
        <h2 className="text-4xl font-bold mb-8">TEAM</h2>
        <div className="space-y-4">
          {['Faculty', 'Mentor', 'Manager'].map((role) => (
            <button
              key={role}
              className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-xl font-semibold py-3 rounded-xl shadow-md hover:scale-105 transform transition duration-300"
            >
              {role}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;