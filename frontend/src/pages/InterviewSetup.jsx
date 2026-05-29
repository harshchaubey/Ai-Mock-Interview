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
        <div className="flex justify-center items-center min-h-screen bg-[#09090b] px-4 py-12">
            <div className="w-full max-w-xl bg-surface border border-border rounded-2xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-border bg-zinc-900/50">
                    <h2 className="text-2xl font-semibold text-white tracking-tight">Configure Interview</h2>
                    <p className="text-zinc-400 text-sm mt-1">Select parameters for your AI mock interview.</p>
                </div>
                
                <form onSubmit={handleStart} className="p-8 space-y-8">
                    {/* Category Selection */}
                    <div>
                        <label className="block text-sm font-medium text-zinc-300 mb-3">Topic / Role</label>
                        <div className="relative">
                            <select
                                className="w-full pl-4 pr-10 py-2.5 bg-zinc-900/50 border border-border rounded-lg text-white appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="Java">Java Developer</option>
                                <option value="Web Development">Frontend/Web Development</option>
                                <option value="DBMS">Database Management (DBMS)</option>
                                <option value="Operating Systems">Operating Systems</option>
                                <option value="System Design">System Design</option>
                                <option value="HR Interview">Behavioral / HR Interview</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-zinc-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>

                    {/* Difficulty Selection */}
                    <div>
                        <label className="block text-sm font-medium text-zinc-300 mb-3">Difficulty Level</label>
                        <div className="grid grid-cols-3 gap-3">
                            {['Easy', 'Medium', 'Hard'].map((lvl) => (
                                <div 
                                    key={lvl}
                                    onClick={() => setDifficulty(lvl)}
                                    className={`cursor-pointer py-2.5 text-center rounded-lg text-sm font-medium border transition-all ${
                                        difficulty === lvl 
                                        ? 'bg-primary/10 border-primary text-primary' 
                                        : 'bg-zinc-900/50 border-border text-zinc-400 hover:bg-zinc-800'
                                    }`}
                                >
                                    {lvl}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Questions Slider */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <label className="text-sm font-medium text-zinc-300">Number of Questions</label>
                            <span className="text-sm font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md border border-primary/20">{questionsCount}</span>
                        </div>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-primary"
                            value={questionsCount}
                            onChange={(e) => setQuestionsCount(parseInt(e.target.value))}
                        />
                        <div className="flex justify-between text-xs text-zinc-500 mt-2">
                            <span>Short (1)</span>
                            <span>Long (10)</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-4 flex gap-3">
                        <button 
                            type="button" 
                            onClick={() => navigate('/dashboard')} 
                            className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 border border-transparent text-white text-sm font-medium rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="flex-[2] py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-blue-500/20 flex justify-center items-center"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Initializing AI...
                                </span>
                            ) : 'Start Interview'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InterviewSetup;
