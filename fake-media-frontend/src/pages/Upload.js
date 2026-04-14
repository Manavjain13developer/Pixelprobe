import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Loader from '../components/Loader';
import './Upload.css';

// Card component with preview logic
const MediaUploadCard = ({ title, accept, onFileChange, type, fileType, previewUrl }) => {
    const fileInputRef = useRef(null);
    const showPreview = fileType === type && previewUrl;

    return (
        <div className="relative cursor-pointer" onClick={() => !showPreview && fileInputRef.current?.click()}>
            {showPreview ? (
                <div className="w-full h-56 bg-gray-800/50 rounded-lg flex items-center justify-center p-2 border-2 border-indigo-500 shadow-lg">
                    {type === 'image' && <img src={previewUrl} alt="Preview" className="max-w-full max-h-full object-contain rounded-md" />}
                    {type === 'video' && <video src={previewUrl} controls className="max-w-full max-h-full rounded-md" />}
                    {type === 'audio' && (
                        <div className="w-full p-4 flex flex-col items-center justify-center">
                            <p className="text-center text-gray-300 mb-4 truncate font-medium">{title}</p>
                            <audio src={previewUrl} controls className="w-full" />
                        </div>
                    )}
                </div>
            ) : (
                <div className={`upload-card-container transition-opacity duration-300 ${fileType && fileType !== type ? 'opacity-40' : 'opacity-100'}`}>
                    <div className="folder">
                        <div className="front-side">
                            <div className="tip"></div>
                            <div className="cover"></div>
                        </div>
                        <div className="back-side cover"></div>
                    </div>
                    <div className="custom-file-upload">
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept={accept}
                            onChange={onFileChange}
                            style={{ display: 'none' }}
                        />
                        {title}
                    </div>
                </div>
            )}
        </div>
    );
};

const Upload = () => {
    const [uploadedFile, setUploadedFile] = useState(null);
    const [isLoadingPage, setIsLoadingPage] = useState(true);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [fileType, setFileType] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Simulate loading time for smooth transition
        const timer = setTimeout(() => {
            setIsLoadingPage(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        // Clean up the object URL to prevent memory leaks
        return () => { if (previewUrl) URL.revokeObjectURL(previewUrl); };
    }, [previewUrl]);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
        // Reset the input value to allow uploading the same file again
        e.target.value = null;
    };

    const handleFile = (file) => {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'video/mp4', 'audio/mp3', 'audio/wav'];
        if (!validTypes.includes(file.type)) {
            alert('Please upload a valid file type (JPG, PNG, MP4, MP3, WAV)');
            return;
        }
        if (file.size > 100 * 1024 * 1024) { // 100MB
            alert('File size must be less than 100MB');
            return;
        }

        setUploadedFile(file);
        setPreviewUrl(URL.createObjectURL(file));

        // Determine file type for UI state
        if (file.type.startsWith('image/')) setFileType('image');
        else if (file.type.startsWith('video/')) setFileType('video');
        else if (file.type.startsWith('audio/')) setFileType('audio');
    };

    const resetUpload = () => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setUploadedFile(null);
        setAnalysisResult(null);
        setIsAnalyzing(false);
        setProgress(0);
        setPreviewUrl(null);
        setFileType(null);
    };

    const analyzeFile = async () => {
        if (!uploadedFile) {
            alert("Please select a file first.");
            return;
        }

        // --- CHANGE #1: Added a check for audio files ---
        // Prevents sending an audio file to the backend which doesn't support it.
        if (fileType === 'audio') {
            alert("Sorry, audio file analysis is not yet supported.");
            return;
        }

        setIsAnalyzing(true);
        setProgress(0);

        const formData = new FormData();
        formData.append('file', uploadedFile);

        const isVideo = fileType === 'video';
        const endpoint = isVideo ? 'http://127.0.0.1:5000/predict-video' : 'http://127.0.0.1:5000/predict';

        console.log(`Uploading to ${endpoint}`);

        try {
            const response = await axios.post(endpoint, formData, {
                onUploadProgress: (progressEvent) => {
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setProgress(percent);
                },
            });

            const result = response.data;
            console.log('✅ Analysis Result from server:', result);

            // --- CHANGE #2: Ensured confidence is always an integer ---
            setAnalysisResult({
                confidence: Math.round(result.confidence || 0), // Use Math.round for safety
                isDeepfake: result.prediction === "Fake",
                details: result.details || {}
            });
        } catch (error) {
            console.error('Error during analysis:', error);
            alert('Analysis failed. Please ensure the backend server is running and check the console.');
            resetUpload();
        } finally {
            setIsAnalyzing(false);
        }
    };

    if (isLoadingPage) {
        return <Loader />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100">
            <header className="bg-gray-900 shadow-lg sticky top-0 z-50 border-b border-gray-800">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        <Link to="/" className="flex items-center space-x-3">
                            <div className="bg-indigo-600 p-2 rounded-lg">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            </div>
                            <h1 className="text-xl font-bold neon-link">PixelProbe</h1>
                        </Link>
                        <nav className="hidden md:flex space-x-8">
                            <Link to="/" className="text-gray-300 hover:text-indigo-400 font-medium neon-link">Home</Link>
                            <Link to="/upload" className="text-indigo-400 font-medium neon-link">Upload</Link>
                            <Link to="/about" className="text-gray-300 hover:text-indigo-400 font-medium neon-link">About</Link>
                            <Link to="/contact" className="text-gray-300 hover:text-indigo-400 font-medium neon-link">Contact</Link>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="py-16 min-h-[calc(100vh-80px)] flex items-center">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4">Upload Media for Analysis</h1>
                            <p className="text-xl text-gray-300">
                                {uploadedFile ? 'Your selected media is ready for analysis.' : 'Choose the type of media you want to analyze.'}
                            </p>
                        </div>

                        {!isAnalyzing && !analysisResult ? (
                            <div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                                    <MediaUploadCard title="Upload Image" accept="image/jpeg,image/png,image/jpg" type="image" fileType={fileType} previewUrl={previewUrl} onFileChange={handleFileChange} />
                                    <MediaUploadCard title="Upload Video" accept="video/mp4" type="video" fileType={fileType} previewUrl={previewUrl} onFileChange={handleFileChange} />
                                    <MediaUploadCard title={uploadedFile && fileType === 'audio' ? uploadedFile.name : "Upload Audio"} accept="audio/mp3,audio/wav" type="audio" fileType={fileType} previewUrl={previewUrl} onFileChange={handleFileChange} />
                                </div>
                                {uploadedFile && (
                                    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                                        <button onClick={analyzeFile} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-lg shadow-lg transition transform hover:-translate-y-1">Start Analysis</button>
                                        <button onClick={resetUpload} className="bg-gray-700 hover:bg-gray-600 text-white font-medium px-8 py-3 rounded-lg">Choose Different File</button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {isAnalyzing && (
                                    <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/30">
                                        <div className="text-center mb-4"><h3 className="text-lg font-medium text-gray-200">Analyzing Media...</h3><p className="text-gray-400">Please wait while we process your file</p></div>
                                        <div className="w-full bg-gray-700 rounded-full h-2"><div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${progress}%` }}></div></div>
                                        <p className="text-center mt-2 text-sm text-gray-400">{progress}% Complete</p>
                                    </div>
                                )}
                                {analysisResult && (
                                    <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700/30 max-w-lg mx-auto">
                                        <div className="text-center">
                                            <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${analysisResult.isDeepfake ? 'bg-red-900/30 text-red-400' : 'bg-green-900/30 text-green-400'}`}>
                                                {analysisResult.isDeepfake ? <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> : <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                                            </div>
                                            <h3 className={`text-3xl font-bold mb-2 ${analysisResult.isDeepfake ? 'text-red-400' : 'text-green-400'}`}>{analysisResult.isDeepfake ? 'Potential Deepfake Detected' : 'Media Appears Authentic'}</h3>
                                            <p className="text-gray-300 text-lg">Confidence Level: <span className="font-medium">{analysisResult.confidence}%</span></p>
                                            <div className="flex flex-col sm:flex-row gap-4 mt-8">
                                                <button onClick={resetUpload} className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium px-6 py-3 rounded-lg transition duration-300">Upload Another File</button>
                                                <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-lg transition duration-300">Download Report</button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-6 md:mb-0"><div className="flex items-center space-x-3"><div className="bg-indigo-600 p-2 rounded-lg"><svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg></div><h2 className="text-xl font-bold">PixelProbe</h2></div><p className="text-gray-500 mt-2">Detecting fake media with AI technology</p></div>
                        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 text-center md:text-left"><Link to="/privacy" className="text-gray-500 hover:text-indigo-400">Privacy Policy</Link><Link to="/terms" className="text-gray-500 hover:text-indigo-400">Terms of Service</Link><Link to="/contact" className="text-gray-500 hover:text-indigo-400">Contact Us</Link></div>
                    </div>
                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500"><p>© 2025 PixelProbe. All rights reserved.</p></div>
                </div>
            </footer>
        </div>
    );
};

export default Upload;