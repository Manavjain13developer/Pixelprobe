import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';

const About = () => {
  const [isLoadingPage, setIsLoadingPage] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingPage(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoadingPage) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navbar */}
      <header className="bg-gray-900/90 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-gray-800 relative">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h1 className="text-xl font-bold neon-link">PixelProbe</h1>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors neon-link">Home</Link>
              <Link to="/upload" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors neon-link">Upload</Link>
              <Link to="/about" className="text-indigo-400 font-medium transition-colors neon-link">About</Link>
              <Link to="/contact" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors neon-link">Contact</Link>
            </nav>
            <button className="md:hidden text-gray-300 focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-2 space-y-2">
              <Link to="/" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium neon-link">Home</Link>
              <Link to="/upload" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium neon-link">Upload</Link>
              <Link to="/about" className="block py-2 text-indigo-400 font-medium neon-link">About</Link>
              <Link to="/contact" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium neon-link">Contact</Link>
            </nav>
          )}
        </div>
      </header>

      {/* About Content */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">About Us</h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                We are dedicated to fighting misinformation through advanced AI technology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-white">Our Mission</h2>
                <p className="text-gray-300 leading-relaxed">
                  In an era where digital content can be manipulated with increasing ease, our mission is to provide accessible, reliable tools for verifying media authenticity. We believe everyone deserves to know whether what they're seeing is real.
                </p>
                <div className="flex items-center space-x-4 text-indigo-400">
                  <span className="flex items-center"><svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Reliability</span>
                  <span className="flex items-center"><svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Accuracy</span>
                  <span className="flex items-center"><svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> Speed</span>
                </div>
              </div>
              <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700/50 backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 text-center">
                  <div className="text-6xl mb-4">🛡️</div>
                  <h3 className="text-2xl font-bold text-white mb-2">Trust & Safety</h3>
                  <p className="text-gray-400">Our core value is building trust in digital media.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/30 rounded-3xl p-10 border border-gray-700/30 text-center">
              <h2 className="text-3xl font-bold text-white mb-8">The Technology</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-4">
                  <div className="bg-indigo-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🧠</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Deep Learning</h3>
                  <p className="text-gray-400 text-sm">Powered by state-of-the-art ResNet neural networks.</p>
                </div>
                <div className="p-4">
                  <div className="bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Fast Processing</h3>
                  <p className="text-gray-400 text-sm">Real-time analysis optimized for performance.</p>
                </div>
                <div className="p-4">
                  <div className="bg-purple-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔒</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Privacy First</h3>
                  <p className="text-gray-400 text-sm">Your uploads are processed securely and privately.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/90 backdrop-blur-sm text-gray-300 py-12 border-t border-gray-800 relative z-10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500">© 2025 PixelProbe. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default About;
