import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden relative">
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
            <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>

            <div className="z-10 text-center px-4 max-w-4xl">
                <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary drop-shadow-lg">
                    NextGen Mock Interviews
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                    Elevate your career with our AI-driven interview platform. Practice technical and behavioral questions tailored to your goals.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Link to="/register" className="px-8 py-4 bg-primary text-white font-bold rounded-full text-lg hover:bg-indigo-600 transition-all duration-300 shadow-[0_0_20px_rgba(79,70,229,0.5)] hover:shadow-[0_0_30px_rgba(79,70,229,0.8)] transform hover:-translate-y-1">
                        Get Started
                    </Link>
                    <Link to="/login" className="px-8 py-4 bg-gray-800/50 backdrop-blur-md border border-gray-600 text-gray-300 font-bold rounded-full text-lg hover:bg-gray-700 hover:text-white transition-all duration-300">
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
