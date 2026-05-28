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

    return (
        <div className="min-h-screen bg-gray-900 flex flex-col">
            {/* Top Bar */}
            <div className="bg-gray-800 border-b border-gray-700 p-4 shadow-md sticky top-0 z-10">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <div className="text-gray-300 font-semibold flex items-center gap-4">
                        <span className="px-3 py-1 bg-gray-700 rounded-lg border border-gray-600 text-sm">Question {questionData.currentQuestionNumber} of {questionData.totalQuestions}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className={`font-mono text-xl font-bold px-4 py-2 rounded-lg border ${timeLeft <= 30 ? 'text-red-400 border-red-500/30 bg-red-500/10 animate-pulse' : 'text-primary border-primary/30 bg-primary/10'}`}>
                            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                        </div>
                    </div>
                </div>
                {/* Progress bar */}
                <div className="absolute bottom-0 left-0 h-1 bg-gray-700 w-full">
                    <div className="h-full bg-primary transition-all duration-500 ease-out" style={{ width: `${progressPercent}%` }}></div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col max-w-4xl w-full mx-auto p-6">
                <div className="bg-gray-800 border border-gray-700 p-8 rounded-2xl shadow-xl mb-6">
                    <h2 className="text-sm uppercase tracking-widest text-primary font-bold mb-4">Interviewer Question</h2>
                    <p className="text-2xl text-white font-medium leading-relaxed">
                        {questionData.text}
                    </p>
                </div>

                <div className="flex-1 flex flex-col bg-gray-800 border border-gray-700 rounded-2xl shadow-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
                    <div className="bg-gray-700/50 p-3 border-b border-gray-700 flex justify-between items-center">
                        <h2 className="text-sm uppercase tracking-widest text-gray-400 font-bold ml-2">Your Answer</h2>
                    </div>
                    <textarea
                        className="flex-1 w-full bg-transparent p-6 text-gray-200 resize-none focus:outline-none text-lg leading-relaxed placeholder-gray-600"
                        placeholder="Type your detailed answer here..."
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        disabled={loading}
                    ></textarea>
                </div>

                <div className="mt-6 flex justify-end">
                    <button 
                        onClick={handleSubmit} 
                        disabled={loading || !answer.trim()}
                        className="px-8 py-4 bg-primary hover:bg-indigo-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-lg"
                    >
                        {loading ? 'Submitting & Evaluating...' : 'Submit Answer'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InterviewSession;
