import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
    const { logout } = useContext(AuthContext);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/interview/history');
                setHistory(res.data);
            } catch (err) {
                console.error('Failed to fetch history');
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const avgScore = history.length > 0 
        ? (history.reduce((acc, curr) => acc + (curr.totalScore || 0), 0) / history.length).toFixed(1) 
        : '-';

    return (
        <div className="min-h-screen bg-[#09090b] text-zinc-100 p-6 md:p-10 font-sans">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-10 pb-6 border-b border-border">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-white">Dashboard</h1>
                        <p className="text-zinc-400 mt-1 text-sm">Overview of your interview performance.</p>
                    </div>
                    <button onClick={logout} className="px-5 py-2 bg-surface hover:bg-surface-hover text-zinc-300 text-sm font-medium rounded-md border border-border transition-colors">
                        Sign Out
                    </button>
                </div>
                
                {/* Stats & Actions */}
                <div className="grid md:grid-cols-3 gap-6 mb-10">
                    {/* Action Card */}
                    <div className="md:col-span-1 bg-gradient-to-b from-primary/10 to-surface border border-primary/20 p-6 rounded-xl flex flex-col items-start shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
                        <h2 className="text-xl font-semibold text-white mb-2 relative z-10">New Interview</h2>
                        <p className="text-zinc-400 text-sm mb-6 leading-relaxed relative z-10">Start a new AI-driven mock interview session customized to your role.</p>
                        <Link to="/setup" className="w-full py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-md transition-colors text-center relative z-10">
                            Configure Session
                        </Link>
                    </div>

                    {/* Stats Cards */}
                    <div className="md:col-span-2 grid grid-cols-2 gap-6">
                        <div className="bg-surface border border-border p-6 rounded-xl flex flex-col justify-center">
                            <div className="text-zinc-400 text-xs font-medium uppercase tracking-wider mb-2">Total Interviews</div>
                            <div className="text-4xl font-bold text-white">{loading ? '...' : history.length}</div>
                        </div>
                        <div className="bg-surface border border-border p-6 rounded-xl flex flex-col justify-center">
                            <div className="text-zinc-400 text-xs font-medium uppercase tracking-wider mb-2">Average Score</div>
                            <div className="text-4xl font-bold text-white flex items-baseline gap-1">
                                {loading ? '...' : avgScore}
                                {history.length > 0 && <span className="text-sm text-zinc-500 font-normal">/ 10</span>}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <h2 className="text-lg font-semibold text-white mb-4">Recent Sessions</h2>
                <div className="bg-surface border border-border rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-border bg-zinc-900/50">
                                    <th className="px-6 py-4 text-xs font-medium text-zinc-400 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs font-medium text-zinc-400 uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-4 text-xs font-medium text-zinc-400 uppercase tracking-wider">Difficulty</th>
                                    <th className="px-6 py-4 text-xs font-medium text-zinc-400 uppercase tracking-wider">Score</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-8 text-center text-zinc-500 text-sm">Loading history...</td>
                                    </tr>
                                ) : history.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center text-zinc-500 text-sm">
                                            No interviews found. Start a new session to see your history here.
                                        </td>
                                    </tr>
                                ) : history.map((session) => (
                                    <tr key={session.id} className="hover:bg-zinc-800/30 transition-colors group">
                                        <td className="px-6 py-4 text-sm text-zinc-300">
                                            {new Date(session.startTime).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                                {session.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                                session.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                                                session.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                                                'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                            }`}>
                                                {session.difficulty}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium text-zinc-200">
                                            {session.totalScore ? session.totalScore.toFixed(1) : '-'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
