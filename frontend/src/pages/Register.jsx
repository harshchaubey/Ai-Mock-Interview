import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/auth/register', { name, email, password });
            const loginRes = await api.post('/auth/login', { email, password });
            login(loginRes.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4 relative">
            <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
            
            <div className="w-full max-w-md bg-surface/50 backdrop-blur-xl border border-border rounded-2xl shadow-2xl p-8 z-10 relative">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Create Account</h2>
                    <p className="text-zinc-400 text-sm">Start your professional interview journey</p>
                </div>
                
                {error && (
                    <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium text-center">
                        {error}
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-zinc-300 mb-1.5">Full Name</label>
                        <input 
                            type="text" 
                            className="w-full px-4 py-2.5 bg-zinc-900/50 border border-border rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            placeholder="John Doe"
                            required 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-300 mb-1.5">Email address</label>
                        <input 
                            type="email" 
                            className="w-full px-4 py-2.5 bg-zinc-900/50 border border-border rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            placeholder="you@company.com"
                            required 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-300 mb-1.5">Password</label>
                        <input 
                            type="password" 
                            className="w-full px-4 py-2.5 bg-zinc-900/50 border border-border rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            placeholder="••••••••"
                            required 
                            minLength="6"
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full py-2.5 mt-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-hover transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-blue-500/20"
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>
                
                <p className="mt-8 text-center text-sm text-zinc-400">
                    Already have an account? <Link to="/login" className="text-primary hover:text-blue-400 font-medium transition-colors">Sign in</Link>
                </p>
                <div className="text-center mt-4">
                    <Link to="/" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">&larr; Back to Home</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
