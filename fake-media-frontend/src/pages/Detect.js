import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Detection() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setResult(null);
  };

  const handleAnalyze = () => {
    if (!selectedFile) return;
    
    setIsAnalyzing(true);
    // Simulate analysis process
    setTimeout(() => {
      const isFake = Math.random() > 0.5;
      setResult({
        isFake,
        confidence: (Math.random() * 40 + 60).toFixed(2),
        details: isFake 
          ? "The analysis detected signs of digital manipulation in multiple areas."
          : "No significant signs of manipulation were detected in this media."
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex flex-col overflow-hidden pt-16">
      <div className="flex-grow py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white text-center mb-4">Media Analysis</h1>
          <p className="text-white/80 text-center mb-10 max-w-2xl mx-auto">
            Upload an image or video to check for signs of manipulation. Our AI will analyze the media and provide a detailed report.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h2 className="text-2xl font-semibold text-white mb-4">Upload Media</h2>
              
              <div className="border-2 border-dashed border-white/30 rounded-xl p-8 text-center mb-6">
                {selectedFile ? (
                  <div className="text-white">
                    <div className="text-4xl mb-2">📁</div>
                    <p className="font-medium truncate">{selectedFile.name}</p>
                    <p className="text-sm opacity-80">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    <button
                      onClick={() => setSelectedFile(null)}
                      className="mt-3 text-sm text-red-300 hover:text-red-100"
                    >
                      Remove File
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="text-4xl mb-4">📤</div>
                    <p className="text-white mb-2">Drag & drop your file here</p>
                    <p className="text-white/70 text-sm mb-4">or</p>
                    <label className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg cursor-pointer transition-colors">
                      Browse Files
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*,video/*"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                )}
              </div>
              
              <button
                onClick={handleAnalyze}
                disabled={!selectedFile || isAnalyzing}
                className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${
                  !selectedFile || isAnalyzing
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
                }`}
              >
                {isAnalyzing ? "Analyzing..." : "Analyze Media"}
              </button>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h2 className="text-2xl font-semibold text-white mb-4">Analysis Results</h2>
              
              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
                  <p className="text-white">Analyzing your media...</p>
                </div>
              ) : result ? (
                <div className={`p-4 rounded-xl ${result.isFake ? "bg-red-400/20" : "bg-green-400/20"} border ${result.isFake ? "border-red-400/50" : "border-green-400/50"}`}>
                  <div className="text-4xl mb-4 text-center">{result.isFake ? "❌" : "✅"}</div>
                  <h3 className={`text-xl font-bold text-center mb-2 ${result.isFake ? "text-red-200" : "text-green-200"}`}>
                    {result.isFake ? "Potential Manipulation Detected" : "No Manipulation Detected"}
                  </h3>
                  <div className="text-white text-center mb-4">
                    Confidence: {result.confidence}%
                  </div>
                  <p className="text-white/90 text-sm">
                    {result.details}
                  </p>
                  <button
                    onClick={() => setResult(null)}
                    className="w-full mt-4 bg-white/10 hover:bg-white/20 text-white font-medium py-2 rounded-lg transition-colors"
                  >
                    Analyze Another File
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-white/70">
                  <div className="text-4xl mb-4">📊</div>
                  <p>Upload a file to see analysis results</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <footer className="bg-gray-900 text-white text-center py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-xl font-bold mb-4 md:mb-0">
              Fake Media <span className="text-indigo-400">Detector</span>
            </div>
            <div className="flex space-x-6 mb-4 md:mb-0">
              <Link to="/privacy" className="hover:text-indigo-400 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-indigo-400 transition-colors">Terms of Service</Link>
              <Link to="/contact" className="hover:text-indigo-400 transition-colors">Contact</Link>
            </div>
            <div>
              © 2025 Fake Media Detection | Built with ❤️ by Manav
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}