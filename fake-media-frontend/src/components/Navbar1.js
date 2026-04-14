import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Add scroll effect to navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-lg shadow-md py-2" : "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 backdrop-blur-md py-3"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <div className={`rounded-lg p-2 mr-3 transition-all duration-300 ${isScrolled ? "bg-indigo-100" : "bg-white/10"}`}>
              <span className={`text-xl ${isScrolled ? "text-indigo-600" : "text-white"}`}>🕵️</span>
            </div>
            <h1 className={`text-xl font-bold ${isScrolled ? "text-gray-800" : "text-white"}`}>
              Pixel<span className="text-indigo-600">Probe</span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${isScrolled ? "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50" : "text-white hover:text-yellow-300"} ${location.pathname === "/" ? "font-bold underline" : ""}`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${isScrolled ? "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50" : "text-white hover:text-yellow-300"} ${location.pathname === "/about" ? "font-bold underline" : ""}`}
            >
              About
            </Link>
            <Link
              to="/detect"
              className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${isScrolled ? "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50" : "text-white hover:text-yellow-300"} ${location.pathname === "/detect" ? "font-bold underline" : ""}`}
            >
              Detection
            </Link>
            <Link
              to="/feedback"
              className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${isScrolled ? "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50" : "text-white hover:text-yellow-300"} ${location.pathname === "/feedback" ? "font-bold underline" : ""}`}
            >
              Feedback
            </Link>
            <Link
              to="/detect"
              className="ml-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Try Detection
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset ${isScrolled ? "focus:ring-indigo-500 text-gray-700" : "focus:ring-white text-white"}`}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
        <div className={`px-2 pt-2 pb-3 space-y-1 sm:px-3 ${isScrolled ? "bg-white" : "bg-gradient-to-b from-indigo-600 to-purple-700"}`}>
          <Link
            to="/"
            className={`block px-3 py-2 rounded-md font-medium transition-colors duration-300 ${isScrolled ? "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600" : "text-white hover:bg-white/10"} ${location.pathname === "/" ? "font-bold underline" : ""}`}
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`block px-3 py-2 rounded-md font-medium transition-colors duration-300 ${isScrolled ? "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600" : "text-white hover:bg-white/10"} ${location.pathname === "/about" ? "font-bold underline" : ""}`}
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            to="/detect"
            className={`block px-3 py-2 rounded-md font-medium transition-colors duration-300 ${isScrolled ? "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600" : "text-white hover:bg-white/10"} ${location.pathname === "/detect" ? "font-bold underline" : ""}`}
            onClick={() => setIsOpen(false)}
          >
            Detection
          </Link>
          <Link
            to="/feedback"
            className={`block px-3 py-2 rounded-md font-medium transition-colors duration-300 ${isScrolled ? "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600" : "text-white hover:bg-white/10"} ${location.pathname === "/feedback" ? "font-bold underline" : ""}`}
            onClick={() => setIsOpen(false)}
          >
            Feedback
          </Link>
          <Link
            to="/detect"
            className="block mt-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white px-3 py-2.5 rounded-lg font-semibold text-center shadow-md transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Try Detection
          </Link>
        </div>
      </div>
    </nav>
  );
}