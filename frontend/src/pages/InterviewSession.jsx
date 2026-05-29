import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';

const InterviewSession = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [questionData, setQuestionData] = useState(location.state?.question || null);
    const [answer, setAnswer] = useState('');
    const [loading, setLoading] = useState(false);
    const [timeLeft, setTimeLeft] = useState(120);

    useEffect(() => {
        if (!questionData) {
            navigate('/dashboard');
        }
    }, [questionData, navigate]);

    useEffect(() => {
        if (timeLeft > 0 && !loading) {
            const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timerId);
        } else if (timeLeft === 0 && !loading) {
            handleSubmit();
        }
    }, [timeLeft, loading]);

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post(`/interview/question/${questionData.questionId}/answer`, { answer });
            setAnswer('');
            setTimeLeft(120);
            setLoading(false);
            if (res.data.finished) {
                navigate('/dashboard');
            } else {
                setQuestionData(res.data);
            }
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    if (!questionData) return null;

    const progressPercent = ((questionData.currentQuestionNumber - 1) / questionData.totalQuestions) * 100;
    const isLowTime = timeLeft <= 30;

    return (
        <div className="min-h-screen bg-[#09090b] flex flex-col font-sans">
            {/* Top Navigation Bar */}
            <div className="bg-surface/80 backdrop-blur-md border-b border-border p-4 sticky top-0 z-20">
                <div className="max-w-5xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center border border-primary/30">
                            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <span className="text-zinc-300 font-medium text-sm">
                            Question <span className="text-white font-bold">{questionData.currentQuestionNumber}</span> of {questionData.totalQuestions}
                        </span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className={`font-mono text-lg font-semibold px-4 py-1.5 rounded-md border flex items-center gap-2 ${
                            isLowTime 
                            ? 'text-red-400 border-red-500/30 bg-red-500/10' 
                            : 'text-zinc-300 border-border bg-zinc-900/50'
                        }`}>
                            <svg className={`w-4 h-4 ${isLowTime ? 'animate-pulse text-red-500' : 'text-zinc-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                        </div>
                        <button 
                            onClick={() => navigate('/dashboard')}
                            className="text-zinc-400 hover:text-white transition-colors p-1"
                            title="Exit Session"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                </div>
                {/* Slim Progress bar */}
                <div className="absolute bottom-0 left-0 h-0.5 bg-zinc-800 w-full">
                    <div className="h-full bg-primary transition-all duration-500 ease-out" style={{ width: `${progressPercent}%` }}></div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col max-w-5xl w-full mx-auto p-6 md:p-8 gap-6">
                
                {/* Question Card */}
                <div className="bg-surface border border-border p-8 rounded-xl shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                    <h2 className="text-xs uppercase tracking-widest text-zinc-500 font-semibold mb-3">AI Interviewer</h2>
                    <p className="text-xl md:text-2xl text-zinc-100 font-medium leading-relaxed">
                        {questionData.text}
                    </p>
                </div>

                {/* Editor Area */}
                <div className="flex-1 flex flex-col bg-[#0a0a0c] border border-border rounded-xl shadow-sm overflow-hidden focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all group">
                    <div className="bg-surface border-b border-border px-4 py-2.5 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Your Response</span>
                        </div>
                    </div>
                    <textarea
                        className="flex-1 w-full bg-transparent p-6 text-zinc-300 resize-none focus:outline-none text-base leading-relaxed placeholder-zinc-700"
                        placeholder="Draft your detailed answer here. Structure your thoughts clearly..."
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        disabled={loading}
                        spellCheck="false"
                    ></textarea>
                </div>

                {/* Submit Action */}
                <div className="flex justify-end pt-2">
                    <button 
                        onClick={handleSubmit} 
                        disabled={loading || !answer.trim()}
                        className="px-8 py-3 bg-primary hover:bg-primary-hover text-white font-medium rounded-lg transition-colors shadow-sm shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                Evaluating...
                            </>
                        ) : 'Submit Response'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InterviewSession;
