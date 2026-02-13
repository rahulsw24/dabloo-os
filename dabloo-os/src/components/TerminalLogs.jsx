import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Sparkles, Heart, PartyPopper, MapPin, Video, Phone, Plane, ShieldAlert } from 'lucide-react';

const TerminalLogs = ({ onComplete }) => {
    const [stage, setStage] = useState('eww');
    const [input, setInput] = useState("");
    const [auditIndex, setAuditIndex] = useState(0);
    const [timelineStep, setTimelineStep] = useState(0);
    const scrollContainerRef = useRef(null);

    const auditTasks = [
        { text: "I did saw you at the bar.", wrong: "saw", right: "see" },
        { text: "He did went to the study room.", wrong: "went", right: "go" },
        { text: "You did told me that joke.", wrong: "told", right: "tell" }
    ];

    const timelineMoments = [
        { date: "MAR 31, 2025", msg: "Met her for the first time. Rebooted.", icon: <Heart size={14} className="text-pink-400" /> },
        { date: "APR 01, 2025", msg: "First call. Butterflies at 100%.", icon: <Phone size={14} className="text-blue-400" /> },
        { date: "APR 04, 2025", msg: "First Date at PCO Delhi.", icon: <MapPin size={14} className="text-red-400" /> },
        { date: "APR 08, 2025", msg: "She left for Jaipur. Tensed.", icon: <Plane size={14} className="text-slate-400" /> },
        { date: "APR 27, 2025", msg: "First video call. Perfectly nerve-wracking.", icon: <Video size={14} className="text-green-400" /> },
        { date: "MAY 17, 2025", msg: "MBA Graduation! First kiss. ❤️", icon: <PartyPopper size={14} className="text-yellow-400" /> },
        { date: "MAY 24, 2025", msg: "First trip to Jaipur. Fell in love again.", icon: <MapPin size={14} className="text-orange-400" /> },
        { date: "DEC 2025", msg: "The Mushiness War. Error 404: Chill not found.", icon: <ShieldAlert size={14} className="text-red-500" /> },
        { date: "JAN 01, 2026", msg: "New Year's Eve. Had the time of our lives. Ready for a lifetime of this.", icon: <Sparkles size={14} className="text-pink-500" /> },
    ];

    useEffect(() => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
        }
    }, [timelineStep, stage, auditIndex]);

    useEffect(() => {
        if (stage === 'timeline') {
            const timer = setInterval(() => {
                setTimelineStep(prev => {
                    if (prev < timelineMoments.length - 1) return prev + 1;
                    clearInterval(timer);
                    setTimeout(() => setStage('commit'), 3000);
                    return prev;
                });
            }, 3500);
            return () => clearInterval(timer);
        }
    }, [stage]);

    const handleInput = (e) => {
        const val = e.target.value;
        setInput(val);
        if (stage === 'eww' && val.toUpperCase() === 'EWWWWW') { setStage('audit'); setInput(""); }
        if (stage === 'audit' && val.toLowerCase().trim() === auditTasks[auditIndex].right) {
            if (auditIndex < auditTasks.length - 1) { setAuditIndex(prev => prev + 1); setInput(""); }
            else { setStage('timeline'); setInput(""); }
        }
        if (stage === 'commit' && val.toLowerCase().trim() === 'git commit -m "i love your cheesiness"') {
            setStage('finished');
            setTimeout(() => onComplete(), 2000);
        }
    };

    return (
        <div className="bg-slate-900 rounded-[2rem] p-6 font-mono text-[11px] h-full flex flex-col border border-slate-800 shadow-2xl overflow-hidden">
            <div ref={scrollContainerRef} className="flex-grow min-h-0 overflow-y-auto custom-scrollbar space-y-4 pr-2 pb-4">
                {stage === 'eww' && (
                    <div className="text-red-400">
                        <p className="animate-pulse font-bold tracking-tighter uppercase">!!! ALERT: LOVEY_DOVEY OVERLOAD !!!</p>
                        <p className="mt-2 text-slate-500 italic">"I'd walk a thousand miles just to hold your hand..."</p>
                        <p className="mt-4 text-white font-bold tracking-widest uppercase text-[9px]">Type your favorite reaction:</p>
                    </div>
                )}
                {stage === 'audit' && (
                    <div className="text-blue-300">
                        <p className="text-green-400 mb-4 tracking-tighter">{`> Checking Kernel.Grammar...`}</p>
                        <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                            <p className="text-[9px] text-slate-500 uppercase mb-3 tracking-widest italic">ERROR {auditIndex + 1}/3 FOUND</p>
                            <p className="text-base text-white font-medium">
                                {auditTasks[auditIndex].text.split(" ").map((word, i) => (
                                    <span key={i} className={word === auditTasks[auditIndex].wrong ? "text-red-500 underline decoration-2 underline-offset-4 mx-1" : "mx-0.5"}>{word}</span>
                                ))}
                            </p>
                        </div>
                    </div>
                )}
                {stage === 'timeline' && (
                    <div className="space-y-4">
                        <p className="text-pink-500 font-bold tracking-[0.2em] mb-4 uppercase">{`> RESTORING_RELATIONSHIP_DB...`}</p>
                        {timelineMoments.slice(0, timelineStep + 1).map((m, i) => (
                            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} key={i} className="flex gap-3 border-l-2 border-slate-800 pl-4 py-2">
                                <div className="shrink-0 mt-0.5">{m.icon}</div>
                                <div><span className="text-blue-400 font-bold text-[9px] uppercase">{m.date}</span><p className="text-slate-200 mt-1 leading-relaxed text-[10px]">{m.msg}</p></div>
                            </motion.div>
                        ))}
                    </div>
                )}
                {stage === 'commit' && (
                    <div className="text-yellow-400">
                        <p className="text-green-400 mb-4">{`> Restoration Complete. Acknowledge my Cheesiness to proceed ;)`}</p>
                        <div className="bg-black/40 p-4 rounded-xl border border-slate-800 text-pink-500 font-bold italic text-center text-[10px] select-none">git commit -m "I Love Your Cheesiness"</div>
                    </div>
                )}
                {stage === 'finished' && (
                    <div className="text-green-400 pt-10 text-center">
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><CheckCircle className="mx-auto mb-4" size={40} /></motion.div>
                        <p className="font-black text-sm uppercase tracking-[0.3em]">COMMIT: SUCCESSFUL</p>
                    </div>
                )}
            </div>
            {(stage !== 'timeline' && stage !== 'finished') && (
                <div className="mt-auto flex items-center gap-3 border-t border-slate-800 pt-5 shrink-0">
                    <span className="text-pink-500 font-bold">$</span>
                    <input className="bg-transparent border-none outline-none text-slate-100 w-full" value={input} onChange={handleInput} autoFocus placeholder="Type here..." />
                </div>
            )}
        </div>
    );
};

export default TerminalLogs;