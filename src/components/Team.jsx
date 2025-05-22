import React from 'react';
import teamimage from '../assets/team-image.png';
import { Link } from 'react-router-dom';

const Team = () => {
  return (
    <div
      className="relative rounded-3xl shadow-lg bg-cover bg-center h-screen flex items-center px-6 md:px-20"
      style={{ backgroundImage: `url(${teamimage})` }}
    >
      {/* Gradient Heading */}
      <div className="absolute top-10 left-10 md:left-10 z-10">
        <h2
          className="text-5xl font-extrabold text-transparent bg-clip-text 
            bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 
            transition-all duration-500 ease-in-out hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500"
        >
          Our Team
        </h2>
      </div>

      {/* Card box */}
      <div className="bg-black bg-opacity-60 p-10 rounded-3xl shadow-2xl max-w-sm text-white ml-auto">
        <div className="space-y-4">
          {[
            { label: 'Management Team', path: '/ManagementTeam' },
            { label: 'Mentors', path: '/Mentors' }, // add route later
            { label: 'Councellers', path: '/Councellers' }, // add route later
          ].map(({ label, path }) => (
            <Link
              key={label}
              to={path}
              className="block text-center w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-xl font-semibold py-3 px-4 rounded-xl shadow-lg hover:scale-105 transform transition duration-300"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;