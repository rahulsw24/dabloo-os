import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShieldCheck, PenTool, X, Check } from 'lucide-react';
import Confetti from 'react-confetti';

export default function ValentineSection() {
    const [phase, setPhase] = useState('question'); // 'question', 'contract', 'celebrate'
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
    const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

    useEffect(() => {
        const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleNoHover = () => {
        const randomX = Math.random() * 200 - 100;
        const randomY = Math.random() * 200 - 100;
        setNoButtonPos({ x: randomX, y: randomY });
    };

    return (
        <div className="relative w-full max-w-4xl min-h-[600px] flex items-center justify-center p-6">
            {phase === 'celebrate' && (
                <Confetti
                    width={windowSize.width}
                    height={windowSize.height}
                    numberOfPieces={500}
                    recycle={true}
                    colors={['#f43f5e', '#ec4899', '#fbbf24', '#ffffff']}
                />
            )}

            <AnimatePresence mode="wait">
                {/* PHASE 1: THE INITIAL QUESTION */}
                {phase === 'question' && (
                    <motion.div
                        key="question"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white/90 backdrop-blur-3xl p-12 rounded-[3.5rem] shadow-2xl border border-pink-100 text-center relative overflow-hidden"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="inline-block p-4 bg-pink-100 rounded-full mb-6"
                        >
                            <Heart size={40} className="text-pink-600 fill-pink-600" />
                        </motion.div>

                        {/* Updated Heading per your request */}
                        <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-8">
                            Upgrade Required:<br />
                            <span className="text-pink-600">Will You Be My Valentine?</span>
                        </h2>

                        <div className="flex flex-wrap items-center justify-center gap-6 relative">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setPhase('contract')}
                                className="px-12 py-5 bg-pink-600 text-white rounded-full font-black text-xl shadow-xl shadow-pink-200 flex items-center gap-2"
                            >
                                <Check size={24} /> YES, OBVIOUSLY
                            </motion.button>

                            <motion.button
                                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                                onMouseEnter={handleNoHover}
                                className="px-12 py-5 bg-slate-200 text-slate-500 rounded-full font-black text-xl flex items-center gap-2"
                            >
                                <X size={24} /> NO
                            </motion.button>
                        </div>
                    </motion.div>
                )}

                {/* PHASE 2: THE LOVE TREATY (CONTRACT) */}
                {phase === 'contract' && (
                    <motion.div
                        key="contract"
                        initial={{ opacity: 0, rotateX: 90 }}
                        animate={{ opacity: 1, rotateX: 0 }}
                        className="bg-[#fffcf0] p-10 rounded-sm shadow-2xl border-l-[20px] border-pink-500 text-left max-w-2xl"
                        style={{ fontFamily: "'Times New Roman', serif" }}
                    >
                        <div className="flex justify-between items-start mb-8 border-b-2 border-slate-200 pb-4">
                            <h2 className="text-3xl font-bold text-slate-800 uppercase tracking-tighter">Memorandum of Mushiness</h2>
                            <ShieldCheck className="text-pink-600" size={32} />
                        </div>

                        <div className="space-y-4 text-slate-700 text-sm leading-relaxed overflow-y-auto max-h-[350px] pr-4 custom-scrollbar">
                            <p className="font-bold">Between: The Developer (Rahul) and The Most Ajeeb-di Person Ever! (Dabloo)</p>

                            <p>1. <span className="font-bold uppercase">The Trajectory Clause:</span> The parties acknowledge that whether in Roorkee, Gurgaon, Noida, Bangalore, or Jaipur, the universe was always compiling code to lead them to this specific moment.</p>

                            <p>2. <span className="font-bold uppercase">The Grammar Rights:</span> Dabloo shall maintain full authority to correct "saw" to "see" and "went" to "go" for the duration of the relationship.</p>

                            <p>3. <span className="font-bold uppercase">The Vibe Maintenance:</span> Both parties agree to a minimum of one Indie-Pop Retro playlist per week and mandatory vaping pauses as required for system calibration.</p>

                            <p>4. <span className="font-bold uppercase">The Mushiness Quota:</span> While Dabloo may occasionally protest "over-cheesiness," the Developer reserves the right to be lovey-dovey when the system sync hits 100%.</p>

                            <p>5. <span className="font-bold uppercase">The Lifetime Warranty:</span> This Developer comes with zero bugs (mostly), infinite uptime, and a guarantee that you are the only anomaly that matters.</p>
                        </div>

                        <div className="mt-12 pt-8 border-t-2 border-dashed border-slate-300">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setPhase('celebrate')}
                                className="w-full bg-slate-900 text-white py-6 rounded-xl font-black text-xl flex items-center justify-center gap-4 hover:bg-pink-600 transition-colors"
                            >
                                <PenTool size={24} /> SIGN & DEPLOY TO PRODUCTION
                            </motion.button>
                            <p className="text-center text-[10px] mt-4 text-slate-400 font-mono">By clicking, you agree to be the coolest girl in my universe forever.</p>
                        </div>
                    </motion.div>
                )}

                {/* PHASE 3: THE CELEBRATION */}
                {phase === 'celebrate' && (
                    <motion.div
                        key="celebrate"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                            className="relative inline-block"
                        >
                            <div className="absolute inset-0 blur-3xl bg-pink-500/20 rounded-full" />
                            <Heart size={120} className="text-pink-600 fill-pink-600 relative z-10" />
                        </motion.div>

                        <h1 className="text-7xl font-black text-slate-900 tracking-tighter mt-8 mb-4">
                            DESTINY <span className="text-pink-600 font-serif italic">COMPLETED.</span>
                        </h1>
                        <p className="text-2xl font-bold text-slate-500 uppercase tracking-[0.3em] font-mono">
                            Status: Infinite Love Found
                        </p>

                        <div className="mt-12 flex justify-center gap-12">
                            <div className="flex flex-col">
                                <span className="text-4xl font-black text-pink-600">∞</span>
                                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-widest">Years of Uptime</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-4xl font-black text-pink-600">100%</span>
                                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-widest">Soul Sync</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}