import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldAlert, Zap, Target } from 'lucide-react';

const SystemDialogue = ({ isOpen, onClose, taskTitle, description, phase }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                /* The Overlay Backdrop */
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6"
                >
                    {/* The Dialogue Card */}
                    <motion.div
                        initial={{ scale: 0.9, y: 20, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.9, y: 20, opacity: 0 }}
                        className="bg-white rounded-[2.5rem] shadow-2xl border-2 border-pink-100 max-w-lg w-full overflow-hidden"
                    >
                        {/* Header Banner */}
                        <div className="bg-slate-900 p-6 flex items-center gap-4">
                            <div className="p-3 bg-pink-500 rounded-2xl shadow-[0_0_20px_rgba(236,72,153,0.4)]">
                                <Terminal className="text-white" size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-mono text-pink-400 font-black uppercase tracking-[0.3em] mb-1">
                                    Kernel_Module // Phase_0{phase}
                                </p>
                                <h3 className="text-white font-black text-xl tracking-tight uppercase">
                                    Incoming Briefing
                                </h3>
                            </div>
                        </div>

                        {/* Content Body */}
                        <div className="p-8 text-center">
                            <div className="inline-flex items-center gap-2 bg-pink-50 px-3 py-1 rounded-full mb-4">
                                <Target className="text-pink-600" size={14} />
                                <span className="text-[10px] font-black text-pink-600 uppercase tracking-widest">
                                    Objective: {taskTitle}
                                </span>
                            </div>

                            <p className="text-slate-600 text-sm leading-relaxed font-medium mb-8">
                                {description}
                            </p>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={onClose}
                                className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-pink-600 transition-all shadow-xl flex items-center justify-center gap-3"
                            >
                                <Zap size={16} className="fill-current" />
                                Execute Mission Trajectory
                            </motion.button>
                        </div>

                        {/* Footer Status */}
                        <div className="bg-slate-50 py-3 border-t border-slate-100 text-center">
                            <p className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                                Authentication Status: Princess Dabloo Verified
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SystemDialogue;