import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Flame, Heart, Zap, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
} from 'chart.js';
import { Radar, Line } from 'react-chartjs-2';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend, CategoryScale, LinearScale);

const LoveAnalytics = ({ onComplete }) => {
    const [stats, setStats] = useState({ grammar: 80, ajeebness: 50, mushiness: 60, vaping: 40 });
    const [isMatched, setIsMatched] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [feedback, setFeedback] = useState("System uncalibrated. Adjust sliders.");

    useEffect(() => { checkVibe(); }, [stats]);

    const checkVibe = () => {
        const isGrammarOk = stats.grammar === 100;
        const isAjeebOk = stats.ajeebness >= 90;
        const isMushyOk = stats.mushiness <= 20;
        const isVapeOk = stats.vaping >= 70;

        if (!isGrammarOk) setFeedback("Grammar < 100%: System Error.");
        else if (!isMushyOk) setFeedback("Mushiness > 20%: Suppression required.");
        else if (!isAjeebOk) setFeedback("Ajeeb-ness < 90%: Node too normal.");
        else if (!isVapeOk) setFeedback("Vaping < 70%: Cloud density low.");
        else {
            setFeedback("Vibe Optimized. Harmony Achieved.");
            setIsMatched(true);
        }
    };

    const radarData = {
        labels: ['Grammar', 'Ajeeb', 'Vape', 'Sync', 'Cute'],
        datasets: [{
            data: [stats.grammar, stats.ajeebness, stats.vaping, 100 - stats.mushiness, 100],
            backgroundColor: 'rgba(219, 39, 119, 0.2)',
            borderColor: '#db2777',
            borderWidth: 2,
            pointRadius: 2,
        }],
    };

    const lineData = {
        labels: ['Mar', 'Jun', 'Sep', 'Dec', 'Feb'],
        datasets: [{
            fill: true,
            data: [40, 60, stats.grammar * 0.8, stats.vaping * 0.9, 100],
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            tension: 0.4,
            pointRadius: 0,
        }],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: { r: { min: 0, max: 100, grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { display: false }, pointLabels: { font: { size: 8, weight: 'bold' } } } },
        plugins: { legend: { display: false } },
    };

    if (showResults) {
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-full space-y-3 overflow-hidden">
                <div className="bg-slate-900 p-4 rounded-2xl text-white shadow-lg shrink-0">
                    <p className="text-[8px] font-mono text-pink-400 uppercase mb-1 font-bold tracking-widest">FINAL_REPORT: #LOVE-214</p>
                    <h3 className="text-sm font-black uppercase">Analysis: <span className="text-green-400 italic">"The Dabloo Anomaly"</span></h3>
                    <p className="text-[10px] text-slate-400 mt-1 leading-tight">Identity verified. peak efficiency in Grammar Policing. Trajectory: 100% Stable.</p>
                </div>

                {/* Chart Container: Uses remaining space perfectly */}
                <div className="grid grid-cols-2 gap-2 flex-grow min-h-0">
                    <div className="bg-white/50 p-2 rounded-xl border border-white flex flex-col items-center">
                        <span className="text-[7px] font-bold uppercase text-slate-400 mb-1">Personality Sync</span>
                        <div className="w-full h-full min-h-[120px]"><Radar data={radarData} options={chartOptions} /></div>
                    </div>
                    <div className="bg-white/50 p-2 rounded-xl border border-white flex flex-col items-center">
                        <span className="text-[7px] font-bold uppercase text-slate-400 mb-1">Stability Projection</span>
                        <div className="w-full h-full min-h-[120px]"><Line data={lineData} options={{ ...chartOptions, scales: { y: { display: false }, x: { display: false } } }} /></div>
                    </div>
                </div>

                <button
                    onClick={onComplete}
                    className="shrink-0 w-full bg-pink-600 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg animate-pulse mb-1"
                >
                    Initialize Memory Geofencing
                </button>
            </motion.div>
        );
    }

    return (
        <div className="flex flex-col h-full min-h-0 overflow-hidden">
            {/* Monitor Box */}
            <div className={`p-3.5 rounded-xl border-2 mb-4 transition-all duration-500 shrink-0 ${isMatched ? 'bg-green-50 border-green-200' : 'bg-slate-50 border-slate-100'}`}>
                <div className="flex items-center gap-2 mb-1">
                    {isMatched ? <CheckCircle2 className="text-green-500" size={14} /> : <AlertTriangle className="text-amber-500 animate-pulse" size={14} />}
                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 font-mono">Vibe_Calibration</span>
                </div>
                <p className={`text-[11px] font-bold font-mono leading-tight ${isMatched ? 'text-green-600' : 'text-slate-600'}`}>
                    {`> ${feedback}`}
                </p>
            </div>

            {/* Sliders Container: Scrolls internally if the screen is too small */}
            <div className="flex-grow space-y-2.5 overflow-y-auto custom-scrollbar pr-1 mb-4">
                <SliderItem label="Grammar Level" value={stats.grammar} onChange={(v) => setStats(s => ({ ...s, grammar: parseInt(v) }))} color="accent-indigo-500" />
                <SliderItem label="Mushiness (🤮)" value={stats.mushiness} onChange={(v) => setStats(s => ({ ...s, mushiness: parseInt(v) }))} color="accent-pink-500" />
                <SliderItem label="Ajeeb Energy" value={stats.ajeebness} onChange={(v) => setStats(s => ({ ...s, ajeebness: parseInt(v) }))} color="accent-orange-500" />
                <SliderItem label="Vaping Freq." value={stats.vaping} onChange={(v) => setStats(s => ({ ...s, vaping: parseInt(v) }))} color="accent-emerald-500" />
            </div>

            {/* Action Button */}
            <div className="shrink-0">
                <AnimatePresence>
                    {isMatched && (
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={() => setShowResults(true)}
                            className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg hover:bg-pink-600 transition-all mb-1"
                        >
                            Generate Final Analysis
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

const SliderItem = ({ label, value, onChange, color }) => (
    <div className="bg-white/40 p-3 rounded-xl border border-white shadow-sm">
        <div className="flex justify-between items-center mb-2 px-0.5">
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{label}</span>
            <span className="font-mono text-[10px] font-bold text-pink-600">{value}%</span>
        </div>
        <input type="range" min="0" max="100" value={value} onChange={(e) => onChange(e.target.value)} className={`w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer ${color}`} />
    </div>
);

export default LoveAnalytics;