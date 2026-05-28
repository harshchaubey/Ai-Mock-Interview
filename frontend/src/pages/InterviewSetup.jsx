import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const InterviewSetup = () => {
    const [category, setCategory] = useState('Java');
    const [difficulty, setDifficulty] = useState('Medium');
    const [questionsCount, setQuestionsCount] = useState(3);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleStart = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post('/interview/start', { category, difficulty, questionsCount });
            navigate('/session', { state: { question: res.data, category, difficulty, total: questionsCount } });
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-900 px-4">
            <div className="w-full max-w-lg bg-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-700">
                <h2 className="text-3xl font-extrabold text-white mb-2 text-center">Interview Setup</h2>
                <p className="text-gray-400 text-center mb-8">Customize your mock interview session</p>
                
                <form onSubmit={handleStart} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wide">Category</label>
                        <select
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary appearance-none transition-all"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="Java">Java</option>
                            <option value="Web Development">Web Development</option>
                            <option value="DBMS">DBMS</option>
                            <option value="Operating Systems">Operating Systems</option>
                            <option value="HR Interview">HR Interview</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wide">Difficulty</label>
                        <div className="grid grid-cols-3 gap-3">
                            {['Easy', 'Medium', 'Hard'].map((lvl) => (
                                <div 
                                    key={lvl}
                                    onClick={() => setDifficulty(lvl)}
                                    className={`cursor-pointer py-3 text-center rounded-xl font-medium border transition-all ${difficulty === lvl ? 'bg-primary/20 border-primary text-primary shadow-[0_0_15px_rgba(79,70,229,0.3)]' : 'bg-gray-700 border-gray-600 text-gray-400 hover:bg-gray-600'}`}
                                >
                                    {lvl}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2 uppercase tracking-wide">Number of Questions: {questionsCount}</label>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                            value={questionsCount}
                            onChange={(e) => setQuestionsCount(parseInt(e.target.value))}
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full py-4 mt-4 bg-gradient-to-r from-primary to-indigo-600 hover:from-indigo-500 hover:to-primary text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/40 text-lg flex justify-center items-center gap-2"
                    >
                        {loading ? 'Initializing AI Engine...' : 'Start Interview'}
                    </button>
                    <div className="text-center mt-4">
                        <button type="button" onClick={() => navigate('/dashboard')} className="text-gray-400 hover:text-white transition-colors">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InterviewSetup;
