import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './HomeStars.css'; // Added this import

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    category: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after success message
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        rating: 5,
        category: 'general',
        message: ''
      });
    }, 3000);
  };

  const categories = [
    { value: 'general', label: 'General Feedback' },
    { value: 'feature', label: 'Feature Request' },
    { value: 'bug', label: 'Bug Report' },
    { value: 'performance', label: 'Performance Issue' },
    { value: 'ui', label: 'User Interface' }
  ];

  const stars = [1, 2, 3, 4, 5];

  if (isSubmitted) {
    return (
      <section className="py-16 bg-gradient-to-r from-gray-800 to-gray-700">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="relative">
              {/* Animated Background Elements */}
              <div className="absolute inset-0 flex justify-center items-center">
                {Array.from({ length: 20 }, (_, i) => (
                  <span
                    key={i}
                    className="absolute w-1 h-4 bg-cyan-400 rounded-full animate-pulse"
                    style={{
                      left: '50%',
                      transformOrigin: '0 100px',
                      transform: `rotate(${i * 18}deg)`,
                      animationDelay: `${i * 0.1}s`,
                      opacity: 0.6
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10 bg-gray-800/90 backdrop-blur-sm rounded-2xl p-12 border border-gray-700/50">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-cyan-400 mb-4">Thank You!</h2>
                <p className="text-gray-300 text-lg">
                  Your feedback has been received successfully. We appreciate your input and will use it to improve our service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 bg-gradient-to-r from-gray-800 to-gray-700">
      <div className="container mx-auto px-4">
        <div className="max-w-lg mx-auto">
          <div className="relative">
            {/* Animated Background Elements */}
            {/* Animated Background Elements - Circular Interactive Loader Effect */}
            <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
              {/* Outer rotating ring */}
              <div className="absolute w-[500px] h-[500px] rounded-full border border-cyan-500/20 border-t-cyan-400/50 animate-[spin_10s_linear_infinite]" />

              {/* Middle counter-rotating ring */}
              <div className="absolute w-[400px] h-[400px] rounded-full border border-purple-500/20 border-b-purple-400/50 animate-[spin_15s_linear_infinite_reverse]" />

              {/* Inner pulsing circle */}
              <div className="absolute w-[300px] h-[300px] rounded-full border border-blue-500/20 bg-blue-500/5 animate-pulse" />

              {/* Decorative orbiting dots */}
              <div className="absolute w-[450px] h-[450px] animate-[spin_20s_linear_infinite]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              </div>
              <div className="absolute w-[350px] h-[350px] animate-[spin_12s_linear_infinite_reverse]">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_10px_rgba(192,132,252,0.8)]" />
              </div>
            </div>

            {/* Form Container */}
            <div className="relative z-10 bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
              <h2 className="text-3xl font-bold text-cyan-400 text-center mb-8">
                Share Your Feedback
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <input
                    type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} required
                    className="w-full h-12 bg-transparent border-2 border-gray-600 rounded-full px-4 text-white text-lg transition-all duration-500 focus:border-cyan-400 focus:outline-none peer" placeholder=" " />
                  <label htmlFor="name" className="absolute left-4 -top-2 text-sm bg-gray-800 px-2 text-cyan-400 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-lg peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-sm peer-focus:text-cyan-400">
                    Your Name
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email" name="email" id="email" value={formData.email} onChange={handleInputChange} required
                    className="w-full h-12 bg-transparent border-2 border-gray-600 rounded-full px-4 text-white text-lg transition-all duration-500 focus:border-cyan-400 focus:outline-none peer" placeholder=" " />
                  <label htmlFor="email" className="absolute left-4 -top-2 text-sm bg-gray-800 px-2 text-cyan-400 transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-lg peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-sm peer-focus:text-cyan-400">
                    Email Address
                  </label>
                </div>

                <div>
                  <label className="block text-white text-lg font-medium mb-3 text-center">Rate Your Experience</label>
                  <div className="flex justify-center space-x-2">
                    {stars.map((star) => (
                      <button key={star} type="button" onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                        className={`text-3xl transition-all duration-300 hover:scale-110 ${star <= formData.rating ? 'text-yellow-400' : 'text-gray-600'}`}>
                        ⭐
                      </button>
                    ))}
                  </div>
                  <p className="text-center text-gray-400 text-sm mt-2">{formData.rating} star{formData.rating !== 1 ? 's' : ''}</p>
                </div>

                <div className="relative">
                  <select name="category" value={formData.category} onChange={handleInputChange}
                    className="w-full h-12 bg-gray-800 border-2 border-gray-600 rounded-full px-4 text-white text-lg transition-all duration-500 focus:border-cyan-400 focus:outline-none appearance-none cursor-pointer">
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value} className="bg-gray-800 text-white">{cat.label}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>

                <div className="relative">
                  <textarea name="message" value={formData.message} onChange={handleInputChange} required rows={5}
                    className="w-full bg-transparent border-2 border-gray-600 rounded-2xl px-4 py-3 text-white text-lg transition-all duration-500 focus:border-cyan-400 focus:outline-none resize-none"
                    placeholder="Share your thoughts, suggestions, or report issues..." />
                </div>

                <button type="submit" disabled={isSubmitting}
                  className="w-full h-12 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-gray-900 font-bold rounded-full transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none">
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </div>
                  ) : ('Send Feedback')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v11m0 5l4.879-4.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242z" />
        </svg>
      ),
      title: 'Real-time Detection',
      description: 'Instant analysis of media files with our advanced AI algorithms.'
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'High Accuracy AI',
      description: 'Trained on millions of samples for precise fake media identification.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M8 4h10a2 2 0 0 1 2 2v10m-.584 3.412a2 2 0 0 1 -1.416 .588h-12a2 2 0 0 1 -2 -2v-12c0 -.552 .224 -1.052 .586 -1.414" />
          <path d="M4 16l4 -4c.928 -.893 2.072 -.893 3 0l5 5" />
          <path d="M16.5 12.5l1.5 -1.5c.928 -.893 2.072 -.893 3 0l.5 .5" />
          <line x1="3" y1="3" x2="21" y2="21" />
        </svg>
      ),
      title: 'Multiple Media Support',
      description: 'Supports images, videos, and audio files for comprehensive analysis.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M3 12h4l3 8l4 -16l3 8h4" />
        </svg>
      ),
      title: 'ResNet-18 Powered',
      description: 'Utilizing the state-of-the-art ResNet-18 deep learning architecture.'
    }
  ];

  const stats = [
    { value: '78%', label: 'Deepfake Detection Accuracy', description: 'Our model accurately identifies AI-generated content with high precision' },
    { value: '2.5s', label: 'Average Processing Time', description: 'Quick analysis without compromising on detection quality' },
    { value: '10K+', label: 'Media Files Analyzed', description: 'Trusted by users worldwide for media authentication' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100 relative overflow-hidden">
      {/* CSS animations are now embedded in a <style> tag */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-20px) rotate(90deg); }
          50% { transform: translateY(-40px) rotate(180deg); }
          75% { transform: translateY(-20px) rotate(270deg); }
        }
        @keyframes scan-vertical {
          0% { top: 0%; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes scan-horizontal {
          0% { left: 0%; opacity: 0; }
          50% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @keyframes matrix {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
        .animate-scan-vertical {
          animation: scan-vertical 8s infinite linear;
        }
        .animate-scan-horizontal {
          animation: scan-horizontal 6s infinite linear;
          animation-delay: 3s;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="stars-container">
          <div id="stars"></div>
          <div id="stars2"></div>
          <div id="stars3"></div>
        </div>
        {Array.from({ length: 20 }, (_, i) => (<div key={`particle-${i}`} className="absolute w-2 h-2 bg-indigo-400/20 rounded-full" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animation: `float ${15 + Math.random() * 10}s infinite linear`, animationDelay: `${Math.random() * 10}s` }} />))}
        <div className="absolute inset-0 opacity-5"><div className="grid grid-cols-12 h-full">{Array.from({ length: 144 }, (_, i) => (<div key={`grid-${i}`} className="border border-indigo-400/10 relative" style={{ animation: `pulse ${3 + (i % 4)}s infinite`, animationDelay: `${(i % 12) * 0.1}s` }} />))}</div></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
        <div className="absolute inset-0"><div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent animate-scan-vertical" /><div className="absolute h-full w-0.5 bg-gradient-to-b from-transparent via-indigo-400/30 to-transparent animate-scan-horizontal" /></div>
        <div className="absolute inset-0 opacity-5">{Array.from({ length: 15 }, (_, i) => (<div key={`matrix-${i}`} className="absolute text-xs font-mono text-green-400 whitespace-nowrap" style={{ left: `${(i * 6.67)}%`, animation: `matrix ${10 + Math.random() * 5}s infinite linear`, animationDelay: `${Math.random() * 5}s` }}>{Array.from({ length: 20 }, () => Math.random() > 0.5 ? '1' : '0').join('')}</div>))}</div>
      </div>

      {/* Header/Navbar */}
      <header className="bg-gray-900/90 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-gray-800 relative">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-indigo-600 p-2 rounded-lg"><svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg></div>
              <h1 className="text-xl font-bold neon-link">PixelProbe</h1>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors neon-link">Home</Link>
              <Link to="/upload" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors neon-link">Upload</Link>
              <Link to="/about" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors neon-link">About</Link>
              <Link to="/contact" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors neon-link">Contact</Link>
            </nav>
            <button className="md:hidden text-gray-300 focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{isMenuOpen ? (<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />) : (<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />)}</svg>
            </button>
          </div>
          {isMenuOpen && (<nav className="md:hidden mt-4 pb-2 space-y-2"><Link to="/" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium transition-colors">Home</Link><Link to="/upload" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium transition-colors">Upload</Link><Link to="/about" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium transition-colors">About</Link><Link to="/contact" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium transition-colors">Contact</Link></nav>)}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm border-b border-gray-700 relative z-10">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <div className="mb-6 bg-indigo-900/30 p-4 rounded-full"><svg className="w-12 h-12 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg></div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Detect AI-Generated Fake Media</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl text-gray-300">Identify manipulated images, videos, and audio with our advanced detection technology</p>
          <Link to="/upload" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-4 rounded-lg shadow-lg transition duration-300 transform hover:-translate-y-1">Get Started</Link>
        </div>
      </section>

      {/* Features Section - UPDATED WITH GLASS EFFECT */}
      <section className="py-16 bg-gray-800/80 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Detector</h2>
          <div className="relative w-full overflow-hidden mask-gradient-to-r">
            {/* Gradient masks for smooth fade edges */}
            <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent z-20 z-index-fix"></div>
            <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-gray-900 via-gray-900/80 to-transparent z-20 z-index-fix"></div>

            <div className="flex animate-marquee space-x-8 w-max">
              {[...features, ...features].map((feature, index) => (
                <div key={index} className="relative font-sans text-white overflow-hidden group w-80 flex-shrink-0">
                  <div className="absolute w-24 h-24 bg-[#fab5704c] rounded-full top-[30%] right-[7%] transition-transform duration-500 group-hover:scale-125"></div>
                  <div className="absolute h-12 top-[8%] right-[5%] border border-white/20"></div>
                  <div className="relative z-10 h-full p-6 bg-white/10 border border-white/20 backdrop-blur-xl rounded-lg transition-all duration-300 group-hover:border-white/40 group-hover:shadow-2xl group-hover:shadow-orange-500/20 flex flex-col text-center items-center">
                    <div className="text-indigo-400 mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-medium mb-2 tracking-wider">{feature.title}</h3>
                    <p className="text-gray-300 text-sm font-light tracking-wide">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900/80 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Detection Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">{stats.map((stat, index) => (<div key={index} className="bg-gray-800/50 p-8 rounded-xl border border-gray-700/30 text-center"><div className="text-4xl font-bold text-indigo-400 mb-2">{stat.value}</div><h3 className="text-xl font-semibold mb-4">{stat.label}</h3><p className="text-gray-400">{stat.description}</p></div>))}</div>
        </div>
      </section>

      <FeedbackForm />

      {/* Footer */}
      <footer className="bg-gray-900/90 backdrop-blur-sm text-gray-300 py-12 border-t border-gray-800 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0"><div className="flex items-center space-x-3"><div className="bg-indigo-600 p-2 rounded-lg"><svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg></div><h2 className="text-xl font-bold">PixelProbe</h2></div><p className="text-gray-500 mt-2">Detecting fake media with AI technology</p></div>
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 text-center md:text-left"><Link to="/privacy" className="text-gray-500 hover:text-indigo-400 transition-colors">Privacy Policy</Link><Link to="/terms" className="text-gray-500 hover:text-indigo-400 transition-colors">Terms of Service</Link><Link to="/contact" className="text-gray-500 hover:text-indigo-400 transition-colors">Contact Us</Link></div>
            <div className="mt-6 md:mt-0 flex space-x-4"><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-400 transition-colors"><span className="sr-only">Twitter</span><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.105 4.105 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg></a><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-400 transition-colors"><span className="sr-only">GitHub</span><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg></a><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-400 transition-colors"><span className="sr-only">LinkedIn</span><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg></a></div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500"><p>© 2025 PixelProbe. All rights reserved.</p></div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

