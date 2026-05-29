import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="min-h-screen bg-[#09090b] font-sans selection:bg-primary/30 selection:text-primary-100">
            
            {/* Navigation / Header */}
            <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#09090b]/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <span className="text-white font-bold tracking-tight text-lg">NextGenMock</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Sign In</Link>
                        <Link to="/register" className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-zinc-200 transition-colors">Get Started</Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
                {/* Background glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] opacity-30 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-purple-500/0 blur-[100px] rounded-full"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex flex-col items-center text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-300 mb-8 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                            Powered by Google Gemini 3.5 AI
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white mb-6 leading-[1.1]">
                            Acing interviews is <br className="hidden md:block"/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">no longer a mystery.</span>
                        </h1>
                        
                        <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl font-light leading-relaxed">
                            Experience hyper-realistic technical and behavioral mock interviews. Get instantly evaluated on your strengths, weaknesses, and communication by an expert AI.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <Link to="/register" className="px-8 py-4 bg-primary text-white font-semibold rounded-full text-base hover:bg-primary-hover transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                                Start Free Session
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                            </Link>
                            <a href="#features" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full text-base hover:bg-white/10 transition-all duration-300 flex items-center justify-center">
                                View Features
                            </a>
                        </div>
                    </div>

                    {/* Dashboard Mockup */}
                    <div className="mt-20 relative mx-auto max-w-5xl perspective-1000">
                        <div className="rounded-2xl border border-white/10 bg-[#18181b]/80 backdrop-blur-xl shadow-2xl overflow-hidden transform rotate-x-2 hover:rotate-x-0 transition-transform duration-700 ease-out">
                            <div className="h-10 bg-black/40 border-b border-white/5 flex items-center px-4 gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                            </div>
                            <div className="p-6 md:p-10 grid md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <div className="h-4 w-32 bg-white/10 rounded"></div>
                                    <div className="h-10 w-full bg-white/5 rounded-lg border border-white/5"></div>
                                    <div className="h-32 w-full bg-white/5 rounded-lg border border-white/5"></div>
                                    <div className="h-10 w-40 bg-primary/20 border border-primary/30 rounded-lg"></div>
                                </div>
                                <div className="space-y-4 bg-black/30 p-6 rounded-xl border border-white/5">
                                    <div className="flex justify-between items-center mb-4">
                                        <div className="text-sm font-semibold text-zinc-400 uppercase">AI Evaluation</div>
                                        <div className="text-emerald-400 font-bold text-xl">8.5 / 10</div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-2 w-full bg-emerald-500/20 rounded-full"><div className="h-full w-[85%] bg-emerald-500 rounded-full"></div></div>
                                        <div className="text-xs text-zinc-500 mt-4 leading-relaxed">Strengths: Clear logic, good time complexity analysis.<br/><br/>Weaknesses: Could optimize space complexity further.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 bg-[#0a0a0c] relative border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Everything you need to succeed</h2>
                        <p className="text-zinc-400 text-lg">Stop guessing how you perform in interviews. Get actionable metrics and perfect your delivery before the real thing.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-surface border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors group">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20 mb-6 group-hover:bg-blue-500/20 transition-colors">
                                <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Dynamic AI Generation</h3>
                            <p className="text-zinc-400 leading-relaxed text-sm">Every interview is unique. Our Gemini-powered engine crafts specific questions based on your chosen role and difficulty.</p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-surface border border-border p-8 rounded-2xl hover:border-emerald-500/50 transition-colors group">
                            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20 mb-6 group-hover:bg-emerald-500/20 transition-colors">
                                <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Instant Feedback</h3>
                            <p className="text-zinc-400 leading-relaxed text-sm">Don't wait days for feedback. Get an immediate breakdown of your strengths, weaknesses, and a score out of 10 for every answer.</p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-surface border border-border p-8 rounded-2xl hover:border-purple-500/50 transition-colors group">
                            <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center border border-purple-500/20 mb-6 group-hover:bg-purple-500/20 transition-colors">
                                <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Performance Analytics</h3>
                            <p className="text-zinc-400 leading-relaxed text-sm">Track your progress over time with our comprehensive dashboard. See your average score increase as you practice more.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5"></div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to land your dream job?</h2>
                    <p className="text-xl text-zinc-400 mb-10">Join thousands of candidates who perfected their interview skills with NextGenMock.</p>
                    <Link to="/register" className="inline-flex px-10 py-5 bg-white text-black font-bold rounded-full text-lg hover:bg-zinc-200 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.2)] transform hover:-translate-y-1">
                        Create Your Free Account
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/5 bg-[#09090b] py-12">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <span className="text-zinc-300 font-bold text-sm tracking-wide">NextGenMock</span>
                    </div>
                    <p className="text-sm text-zinc-600 font-medium">
                        &copy; {new Date().getFullYear()} NextGen Mock Interviews. Designed for success.
                    </p>
                    <div className="flex gap-6 text-sm font-medium text-zinc-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
