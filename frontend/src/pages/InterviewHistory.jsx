import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';

const InterviewHistory = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);
    const [selectedSession, setSelectedSession] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/interview/history');
                setHistory(res.data);
                
                // If navigated from dashboard with a specific session ID, select it
                if (location.state?.sessionId && res.data.length > 0) {
                    const session = res.data.find(s => s.id === location.state.sessionId);
                    if (session) setSelectedSession(session);
                } else if (res.data.length > 0) {
                    setSelectedSession(res.data[0]);
                }
            } catch (err) {
                console.error('Failed to fetch history');
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, [location.state]);

    return (
        <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col md:flex-row font-sans">
            {/* Sidebar for Sessions */}
            <div className="w-full md:w-80 bg-surface border-r border-border flex flex-col h-screen md:sticky md:top-0">
                <div className="p-6 border-b border-border flex items-center gap-3">
                    <button onClick={() => navigate('/dashboard')} className="p-1.5 text-zinc-400 hover:text-white bg-zinc-800 rounded-md transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </button>
                    <h2 className="text-lg font-semibold text-white">Interview History</h2>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                    {loading ? (
                        <div className="p-6 text-center text-sm text-zinc-500">Loading...</div>
                    ) : history.length === 0 ? (
                        <div className="p-6 text-center text-sm text-zinc-500">No history available.</div>
                    ) : (
                        <div className="divide-y divide-border">
                            {history.map(session => (
                                <div 
                                    key={session.id}
                                    onClick={() => setSelectedSession(session)}
                                    className={`p-4 cursor-pointer transition-colors border-l-2 ${
                                        selectedSession?.id === session.id 
                                        ? 'bg-primary/5 border-primary' 
                                        : 'hover:bg-zinc-900/50 border-transparent'
                                    }`}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-medium text-sm text-white">{session.category}</span>
                                        <span className="text-xs font-bold text-primary">{session.totalScore ? session.totalScore.toFixed(1) : '-'}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs text-zinc-500">
                                        <span>{new Date(session.startTime).toLocaleDateString()}</span>
                                        <span className="uppercase">{session.difficulty}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content for Details */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 h-screen">
                {selectedSession ? (
                    <div className="max-w-4xl mx-auto pb-20">
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-3xl font-bold text-white">{selectedSession.category}</h1>
                                <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-zinc-800 text-zinc-300 border border-border uppercase">
                                    {selectedSession.difficulty}
                                </span>
                            </div>
                            <p className="text-sm text-zinc-400 flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                {new Date(selectedSession.startTime).toLocaleString()}
                            </p>
                        </div>

                        <div className="bg-surface border border-border p-6 rounded-xl mb-10 flex items-center justify-between">
                            <div>
                                <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-1">Overall Score</h3>
                                <div className="text-4xl font-bold text-white">
                                    {selectedSession.totalScore ? selectedSession.totalScore.toFixed(1) : '0'} <span className="text-lg text-zinc-500 font-normal">/ 10</span>
                                </div>
                            </div>
                        </div>

                        <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                            Question Breakdown
                        </h2>
                        
                        <div className="space-y-6">
                            {selectedSession.questions?.map((q, idx) => (
                                <div key={q.id || idx} className="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
                                    <div className="p-5 border-b border-border bg-zinc-900/30">
                                        <div className="flex justify-between items-start gap-4">
                                            <h3 className="text-base font-medium text-zinc-100 leading-relaxed">
                                                <span className="text-zinc-500 mr-2">{idx + 1}.</span>
                                                {q.questionText}
                                            </h3>
                                            <div className="flex-shrink-0 bg-primary/10 border border-primary/20 px-3 py-1 rounded-md text-primary font-bold text-sm">
                                                {q.score}/10
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-5 space-y-4 text-sm">
                                        <div>
                                            <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Your Answer</h4>
                                            <p className="text-zinc-300 bg-zinc-900/50 p-4 rounded-lg whitespace-pre-wrap font-mono text-xs border border-zinc-800">{q.userAnswer}</p>
                                        </div>
                                        
                                        <div className="grid md:grid-cols-2 gap-4 pt-2">
                                            <div className="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-lg">
                                                <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                    Strengths
                                                </h4>
                                                <p className="text-zinc-300 leading-relaxed">{q.strengths || 'None identified'}</p>
                                            </div>
                                            <div className="bg-rose-500/5 border border-rose-500/10 p-4 rounded-lg">
                                                <h4 className="text-xs font-semibold text-rose-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                                    Weaknesses
                                                </h4>
                                                <p className="text-zinc-300 leading-relaxed">{q.weaknesses || 'None identified'}</p>
                                            </div>
                                        </div>
                                        
                                        <div className="bg-blue-500/5 border border-blue-500/10 p-4 rounded-lg mt-2">
                                            <h4 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                Improvement Suggestions
                                            </h4>
                                            <p className="text-zinc-300 leading-relaxed">{q.improvementSuggestions || 'No suggestions'}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-zinc-500">
                        <svg className="w-16 h-16 mb-4 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                        <p>Select a session from the sidebar to view details.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InterviewHistory;
