import React, { useState, useEffect, useRef } from 'react';
import { Heart, Terminal, BarChart2, MessageCircle, MapPin, ShieldCheck, Cpu, Activity, Lock, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DablooDle from './components/DablooDle';
import LoveAnalytics from './components/LoveAnalytics';
import TerminalLogs from './components/TerminalLogs';
import MemoryMap from './components/MemoryMap';
import ValentineSection from './components/ValentineSection';
import MusicPlayer from './components/MusicPlayer';
import SystemDialogue from './components/SystemDialogue'; // Ensure this component is created

const BentoCard = ({ id, title, icon: Icon, children, className, isLocked, lockMsg, isActive }) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 20 }}
    animate={{
      opacity: 1,
      y: 0,
      scale: isActive ? 1.02 : 1,
      borderColor: isActive ? 'rgba(236, 72, 153, 0.4)' : 'rgba(255, 255, 255, 0.6)'
    }}
    className={`relative bg-white/40 backdrop-blur-2xl border-2 rounded-[2.5rem] p-6 shadow-xl flex flex-col overflow-hidden transition-all duration-700 ${className} ${isLocked ? 'saturate-50' : ''} ${isActive ? 'shadow-pink-200/50 ring-2 ring-pink-500/20' : ''}`}
  >
    <div className="flex items-center justify-between mb-6 shrink-0">
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-2xl ${isLocked ? 'bg-slate-200/50' : 'bg-pink-500/10'}`}>
          <Icon className={isLocked ? 'text-slate-400' : 'text-pink-600'} size={18} />
        </div>
        <h2 className="text-[10px] font-black text-slate-700 uppercase tracking-[0.2em]">{title}</h2>
      </div>
      {isActive && (
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="px-3 py-1 bg-pink-500 text-white text-[8px] font-black rounded-full uppercase tracking-widest"
        >
          Active Task
        </motion.div>
      )}
    </div>

    <div className={`flex-grow min-h-0 transition-all duration-1000 ${isLocked ? 'blur-md grayscale pointer-events-none' : 'blur-0'}`}>
      {children}
    </div>

    {isLocked && (
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-900/5 backdrop-blur-[8px]">
        <div className="bg-white/80 p-3 rounded-full shadow-lg mb-3">
          <Lock className="text-slate-400" size={24} />
        </div>
        <p className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest bg-white/50 px-3 py-1 rounded-full border border-white">
          {lockMsg}
        </p>
      </div>
    )}
  </motion.div>
);

export default function DablooOS() {
  const [hasStarted, setHasStarted] = useState(false);
  const [level, setLevel] = useState(0);
  const [isTerminalDone, setIsTerminalDone] = useState(false);
  const [isAnalyticsDone, setIsAnalyticsDone] = useState(false);
  const [isMapDone, setIsMapDone] = useState(false);

  // --- Dialogue State ---
  const [dialogue, setDialogue] = useState({ isVisible: false, title: '', desc: '', phase: 1 });
  const [lastShownPhase, setLastShownPhase] = useState(0);

  const finalSectionRef = useRef(null);

  const scrollTo = (id) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 500);
  };

  // --- Task Briefing & Scroll Logic ---
  useEffect(() => {
    if (hasStarted) {
      if (level < 6 && lastShownPhase < 1) {
        setDialogue({
          isVisible: true, phase: 1,
          title: "The Neural Memory Matrix",
          desc: "Our relationship data is fragmented. Complete the decryption grid using our specific codes and favorite names to initialize the core OS."
        });
        setLastShownPhase(1);
        scrollTo('matrix');
      }
      else if (level >= 6 && !isTerminalDone && lastShownPhase < 2) {
        setDialogue({
          isVisible: true, phase: 2,
          title: "System Log Audit",
          desc: "Kernel error detected. My past logs are full of 'Grammar Bugs'. As the official Grammar Nazi, you must audit the logs and correct the syntax to proceed."
        });
        setLastShownPhase(2);
        scrollTo('terminal');
      }
      else if (isTerminalDone && !isAnalyticsDone && lastShownPhase < 3) {
        setDialogue({
          isVisible: true, phase: 3,
          title: "Vibe Match Engine",
          desc: "The system vibe is currently uncalibrated. Adjust the personality sliders to match our unique frequency. Harmony must be 100% before deployment."
        });
        setLastShownPhase(3);
        scrollTo('analytics');
      }
      else if (isAnalyticsDone && !isMapDone && lastShownPhase < 4) {
        setDialogue({
          isVisible: true, phase: 4,
          title: "Memory Geofencing",
          desc: "Coordinates locked. We need to sync our trajectories across Roorkee, Noida, Bangalore, and Jaipur. Verify the geographic convergence to finalize destiny."
        });
        setLastShownPhase(4);
        scrollTo('map');
      }
      else if (isMapDone) {
        setTimeout(() => {
          finalSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 1000);
      }
    }
  }, [hasStarted, level, isTerminalDone, isAnalyticsDone, isMapDone, lastShownPhase]);

  const getInstruction = () => {
    if (!hasStarted) return "Awaiting Deployment...";
    if (level < 6) return "Phase 1: Decrypt the Memory Matrix.";
    if (!isTerminalDone) return "Phase 2: Audit Logs & Fix System Errors.";
    if (!isAnalyticsDone) return "Phase 3: Calibrate the Vibe Match Engine.";
    if (!isMapDone) return "Phase 4: Verify Geographic Convergence.";
    return "Destiny Confirmed. Initializing Final Reveal.";
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-rose-50 via-slate-50 to-indigo-50 p-4 md:p-10 font-sans text-slate-900 overflow-x-hidden">

      <MusicPlayer autoStart={hasStarted} />

      {/* --- PHASE DIALOGUE BRIEFING --- */}
      <SystemDialogue
        isOpen={dialogue.isVisible}
        onClose={() => setDialogue(prev => ({ ...prev, isVisible: false }))}
        taskTitle={dialogue.title}
        description={dialogue.desc}
        phase={dialogue.phase}
      />

      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[5000] bg-slate-900 flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 12 }}
              className="w-24 h-24 bg-pink-600 rounded-[2.5rem] mb-8 flex items-center justify-center shadow-[0_0_50px_rgba(219,39,119,0.5)]"
            >
              <Cpu className="text-white" size={48} />
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4">
              Dabloo<span className="text-pink-500">OS</span>
            </h1>
            <p className="text-slate-400 font-mono text-sm mb-12 max-w-md leading-relaxed tracking-wide opacity-80 uppercase">
              System Status: Encrypted<br />
              Identity: Princess Dabloo<br />
              Mission: Reconstruct Trajectories of Destiny
            </p>
            <button
              onClick={() => setHasStarted(true)}
              className="group flex items-center gap-4 bg-white text-slate-900 px-10 py-5 rounded-full font-black uppercase tracking-[0.2em] hover:bg-pink-500 hover:text-white transition-all shadow-2xl active:scale-95"
            >
              Initialize System <ChevronDown className="group-hover:translate-y-1 transition-transform" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-6">
          <div className="relative">
            <motion.div
              animate={isMapDone ? { rotate: 360 } : { rotate: level * 60 }}
              transition={isMapDone ? { repeat: Infinity, duration: 4, ease: "linear" } : { type: "spring" }}
              className="w-16 h-16 bg-pink-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-pink-500/30"
            >
              <Cpu className="text-white" size={32} />
            </motion.div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 border-slate-50 rounded-full shadow-lg" />
          </div>
          <div>
            <h1 className="text-5xl font-black tracking-tighter text-slate-900">
              Dabloo<span className="text-pink-600">OS</span>
            </h1>
            <div className="flex items-center gap-3 mt-1">
              <Activity className="text-slate-400" size={12} />
              <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                {`> SYNC_PROGRESS: `}
                <span className="text-pink-500 font-bold">
                  {Math.round(((level / 6) + (isTerminalDone ? 1 : 0) + (isAnalyticsDone ? 1 : 0) + (isMapDone ? 1 : 0)) / 4 * 100)}%
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-md px-8 py-5 rounded-3xl border-2 border-white shadow-xl flex items-center gap-5">
          <ShieldCheck className="text-green-500" size={24} />
          <div className="text-right font-mono tracking-tight">
            <p className="text-[9px] font-mono text-slate-400 leading-none mb-1 uppercase tracking-[0.2em] font-bold">Command_Center</p>
            <p className="text-sm font-black text-slate-800">{getInstruction()}</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-40">
        <BentoCard
          id="matrix"
          title="Neural Memory Matrix"
          icon={MessageCircle}
          className="md:col-span-8 h-[650px]"
          isActive={hasStarted && level < 6}
        >
          <DablooDle onComplete={() => setLevel(6)} onLevelWin={setLevel} />
        </BentoCard>

        <BentoCard
          id="terminal"
          title="System Logs & Audit"
          icon={Terminal}
          className="md:col-span-4 h-[650px]"
          isLocked={level < 6}
          lockMsg="L1 AUTH REQUIRED"
          isActive={level >= 6 && !isTerminalDone}
        >
          <TerminalLogs onComplete={() => setIsTerminalDone(true)} />
        </BentoCard>

        <BentoCard
          id="analytics"
          title="Vibe Match Engine"
          icon={BarChart2}
          className="md:col-span-6 h-[650px]"
          isLocked={!isTerminalDone}
          lockMsg="LOG INTEGRITY ERROR"
          isActive={isTerminalDone && !isAnalyticsDone}
        >
          <LoveAnalytics onComplete={() => setIsAnalyticsDone(true)} />
        </BentoCard>

        <BentoCard
          id="map"
          title="Memory Geofencing"
          icon={MapPin}
          className="md:col-span-6 h-[650px]"
          isLocked={!isAnalyticsDone}
          lockMsg="VIBE SYNC REQUIRED"
          isActive={isAnalyticsDone && !isMapDone}
        >
          <MemoryMap onComplete={() => setIsMapDone(true)} />
        </BentoCard>
      </main>

      <div ref={finalSectionRef} className="min-h-screen flex items-center justify-center">
        <AnimatePresence>
          {isMapDone && <ValentineSection />}
        </AnimatePresence>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
      `}</style>
    </div>
  );
}