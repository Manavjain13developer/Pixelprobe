import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import './ContactGlitch.css';

const Contact = () => {
    const [isLoadingPage, setIsLoadingPage] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoadingPage(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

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
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 3000);
    };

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
                            <Link to="/about" className="text-gray-300 hover:text-indigo-400 font-medium transition-colors neon-link">About</Link>
                            <Link to="/contact" className="text-indigo-400 font-medium transition-colors neon-link">Contact</Link>
                        </nav>
                        <button className="md:hidden text-gray-300 focus:outline-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                    </div>
                    {isMenuOpen && (
                        <nav className="md:hidden mt-4 pb-2 space-y-2">
                            <Link to="/" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium neon-link">Home</Link>
                            <Link to="/upload" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium neon-link">Upload</Link>
                            <Link to="/about" className="block py-2 text-gray-300 hover:text-indigo-400 font-medium neon-link">About</Link>
                            <Link to="/contact" className="block py-2 text-indigo-400 font-medium neon-link">Contact</Link>
                        </nav>
                    )}
                </div>
            </header>

            {/* Contact Content */}
            <section className="py-20 relative z-10">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-500">Get in Touch</h1>
                            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                                Have questions about our deepfake detection technology? We're here to help.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                            {/* Contact Info - Glitch Style */}
                            <div
                                className="glitch-form-wrapper h-full"
                            >
                                <div className="glitch-card h-full flex flex-col">
                                    <div className="card-header">
                                        <div className="card-title">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
                                                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                                <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z"></path>
                                                <path d="M3 7l9 6l9 -6"></path>
                                            </svg>
                                            <span>COMMUNICATION_NODES</span>
                                        </div>
                                        <div className="card-dots"><span></span><span></span><span></span></div>
                                    </div>
                                    <div className="card-body flex-grow flex flex-col justify-center">
                                        <div className="space-y-8">
                                            <div className="form-group mb-0">
                                                <div className="flex items-center space-x-4 mb-2">
                                                    <div className="text-cyan-400">
                                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                                    </div>
                                                    <h4 className="text-lg font-bold text-cyan-400 tracking-wider">EMAIL_UPLINK</h4>
                                                </div>
                                                <p className="text-gray-300 pl-10 font-mono">support@pixelprobe.ai</p>
                                            </div>

                                            <div className="form-group mb-0">
                                                <div className="flex items-center space-x-4 mb-2">
                                                    <div className="text-cyan-400">
                                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                                    </div>
                                                    <h4 className="text-lg font-bold text-cyan-400 tracking-wider">PHYSICAL_COORDINATES</h4>
                                                </div>
                                                <p className="text-gray-300 pl-10 font-mono">Noida Sector 62, India</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form - Glitch Style */}
                            <div
                                className="glitch-form-wrapper h-full"
                            >
                                {isSubmitted ? (
                                    <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 text-center w-full h-full flex flex-col justify-center">
                                        <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">Message Transmitted!</h3>
                                        <p className="text-gray-400">We'll get back to you shortly.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="glitch-card h-full flex flex-col">
                                        <div className="card-header">
                                            <div className="card-title">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="1.5"
                                                    stroke="currentColor"
                                                    fill="none"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                                    <path d="M14 3v4a1 1 0 0 0 1 1h4"></path>
                                                    <path
                                                        d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
                                                    ></path>
                                                    <path
                                                        d="M12 11.5a3 3 0 0 0 -3 2.824v1.176a3 3 0 0 0 6 0v-1.176a3 3 0 0 0 -3 -2.824z"
                                                    ></path>
                                                </svg>
                                                <span>SECURE_TRANSMISSION</span>
                                            </div>
                                            <div className="card-dots"><span></span><span></span><span></span></div>
                                        </div>

                                        <div className="card-body flex-grow">
                                            <div className="form-group">
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder=" "
                                                />
                                                <label htmlFor="name" className="form-label" data-text="USERNAME">USERNAME</label>
                                            </div>

                                            <div className="form-group">
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder=" "
                                                />
                                                <label htmlFor="email" className="form-label" data-text="EMAIL">EMAIL</label>
                                            </div>

                                            <div className="form-group">
                                                <textarea
                                                    id="message"
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleInputChange}
                                                    required
                                                    rows="4"
                                                    placeholder=" "
                                                />
                                                <label htmlFor="message" className="form-label" data-text="WRITE A MESSAGE">WRITE A MESSAGE</label>
                                            </div>

                                            <button data-text={isSubmitting ? "TRANSMITTING..." : "INITIATE_TRANSMISSION"} type="submit" className="submit-btn" disabled={isSubmitting}>
                                                <span className="btn-text">{isSubmitting ? "TRANSMITTING..." : "INITIATE_TRANSMISSION"}</span>
                                            </button>
                                        </div>
                                    </form>
                                )}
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

export default Contact;
