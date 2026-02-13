import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Info, Zap, Sparkles } from 'lucide-react';

const SystemDialogue = ({ isOpen, onClose, taskTitle, description, phase }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ y: 100, opacity: 0, scale: 0.9 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 100, opacity: 0, scale: 0.9 }}
                    className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[7000] w-[90%] max-w-lg"
                >
                    <div className="bg-slate-900/90 backdrop-blur-2xl border border-pink-500/30 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex gap-5 items-start">
                        <div className="p-3 bg-pink-500 rounded-2xl shadow-[0_0_20px_rgba(236,72,153,0.4)] shrink-0">
                            <Terminal className="text-white" size={24} />
                        </div>

                        <div className="flex-grow">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-mono text-pink-400 font-black uppercase tracking-[0.2em]">Phase_0{phase} // Incoming_Briefing</span>
                            </div>
                            <h3 className="text-white font-black text-lg leading-tight mb-2 tracking-tight">
                                {taskTitle}
                            </h3>
                            <p className="text-slate-400 text-xs leading-relaxed font-medium">
                                {description}
                            </p>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={onClose}
                                className="mt-5 w-full py-3 bg-white text-slate-900 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-pink-500 hover:text-white transition-all"
                            >
                                Execute Mission
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SystemDialogue;