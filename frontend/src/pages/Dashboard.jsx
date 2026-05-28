import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
    const { logout } = useContext(AuthContext);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/interview/history');
                setHistory(res.data);
            } catch (err) {
                console.error('Failed to fetch history');
            }
        };
        fetchHistory();
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-4xl font-bold text-white tracking-tight">Dashboard</h1>
                    <button onClick={logout} className="px-6 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium rounded-lg border border-gray-700 transition-colors">
                        Logout
                    </button>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-gradient-to-br from-primary/20 to-indigo-900/20 border border-indigo-500/30 p-8 rounded-2xl flex flex-col items-start shadow-xl">
                        <h2 className="text-2xl font-bold text-white mb-4">Start New Interview</h2>
                        <p className="text-indigo-200 mb-6">Practice your skills with our AI interviewer. Get real-time feedback and improve your answers.</p>
                        <Link to="/setup" className="px-6 py-3 bg-primary hover:bg-indigo-600 text-white font-bold rounded-lg transition-colors shadow-lg shadow-indigo-500/30 mt-auto">
                            Configure Interview
                        </Link>
                    </div>
                    <div className="bg-gray-800 border border-gray-700 p-8 rounded-2xl shadow-xl">
                        <h2 className="text-xl font-bold text-white mb-4">Your Stats</h2>
                        <div className="flex gap-4">
                            <div className="bg-gray-700/50 p-4 rounded-xl flex-1 text-center border border-gray-600">
                                <div className="text-3xl font-black text-primary mb-1">{history.length}</div>
                                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">Interviews</div>
                            </div>
                            <div className="bg-gray-700/50 p-4 rounded-xl flex-1 text-center border border-gray-600">
                                <div className="text-3xl font-black text-secondary mb-1">
                                    {history.length > 0 ? (history.reduce((acc, curr) => acc + (curr.totalScore || 0), 0) / history.length).toFixed(1) : '-'}
                                </div>
                                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">Avg Score</div>
                            </div>
                        </div>
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-white mb-6">Recent Interviews</h2>
                <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden shadow-xl">
                    <table className="w-full text-left">
                        <thead className="bg-gray-700/50 text-gray-300 text-sm uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Date</th>
                                <th className="px-6 py-4 font-semibold">Category</th>
                                <th className="px-6 py-4 font-semibold">Difficulty</th>
                                <th className="px-6 py-4 font-semibold">Score</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {history.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-400 italic">No interviews yet. Time to practice!</td>
                                </tr>
                            ) : history.map((session) => (
                                <tr key={session.id} className="hover:bg-gray-700/20 transition-colors">
                                    <td className="px-6 py-4 text-gray-300">{new Date(session.startTime).toLocaleDateString()}</td>
                                    <td className="px-6 py-4"><span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm font-medium border border-indigo-500/30">{session.category}</span></td>
                                    <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-sm font-medium border ${session.difficulty === 'Easy' ? 'bg-green-500/20 text-green-300 border-green-500/30' : session.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'}`}>{session.difficulty}</span></td>
                                    <td className="px-6 py-4 font-bold text-white">{session.totalScore ? session.totalScore.toFixed(1) : '-'} / 10</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
