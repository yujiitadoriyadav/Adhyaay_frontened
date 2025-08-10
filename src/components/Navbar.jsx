import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Events', href: '#counsellor' },
    { name: 'Services', href: '/counsellor-info' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo and Brand */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Adhyaay Logo" className="h-6 w-6" />
          <span className="text-xl font-bold tracking-wide text-gray-900">ADHYAAY</span>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 text-gray-800 font-medium">
          {navItems.map((item) => (
            <li key={item.name} className="relative group cursor-pointer">
              <a
                href={item.href}
                className="relative inline-block transition-colors duration-300 group-hover:text-blue-600"
              >
                {item.name}
                <span
                  className="absolute left-0 bottom-0 h-0.5 w-0 bg-blue-600 transition-all duration-300 ease-in-out group-hover:w-full"
                />
              </a>
            </li>
          ))}
        </ul>


        {/* Auth Buttons */}
        <div className="hidden md:flex gap-4">
          <button className="bg-blue-900 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-800 transition">Sign In</button>
          <button className="border border-blue-900 text-blue-900 px-5 py-2 rounded-lg font-medium hover:bg-blue-50 transition">Sign Up</button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-800 focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <ul className="md:hidden bg-white shadow-md px-6 py-4 space-y-4 text-gray-800 font-medium">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block hover:text-blue-600 transition duration-200"
              >
                {item.name}
              </a>
            </li>
          ))}
          <li>
            <button className="w-full bg-blue-900 text-white px-4 py-2 rounded-md">Sign In</button>
          </li>
          <li>
            <button className="w-full border border-blue-900 text-blue-900 px-4 py-2 rounded-md">Sign Up</button>
          </li>
        </ul>
      )}
    </nav>
  );
}