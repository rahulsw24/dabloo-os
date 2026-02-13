import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { School, Home, Heart, Zap, Sparkles, ChevronRight } from 'lucide-react';
import L from 'leaflet';

const CHAPTERS = [
    { id: 1, title: "Origin Nodes", desc: "Born 430km apart. Roorkee vs Jaipur. Different worlds, same timeline.", myNode: { name: "Roorkee", pos: [29.8667, 77.8833] }, herNode: { name: "Jaipur", pos: [26.9124, 75.7873] }, dist: "430km" },
    { id: 2, title: "Divergence", desc: "I moved to Noida. You flew 2,100km to Bangalore. The gap widened.", myNode: { name: "Noida", pos: [28.5355, 77.3910] }, herNode: { name: "Bangalore", pos: [12.9716, 77.5946] }, dist: "2,100km" },
    { id: 3, title: "The Pull", desc: "I settled in Gurgaon. You moved to Delhi. The universe was pulling us together.", myNode: { name: "Gurgaon", pos: [28.4595, 77.0266] }, herNode: { name: "Delhi", pos: [28.5392, 77.2032] }, dist: "35km" },
    { id: 4, title: "The Glitch", desc: "I tried moving to Bangalore. I hated it. My Heart knew I belonged near you.", myNode: { name: "Bangalore", pos: [12.9716, 77.5946] }, herNode: { name: "Delhi", pos: [28.5392, 77.2032] }, dist: "2,100km" },
    { id: 5, title: "Convergence", desc: "Back in Gurgaon. You in Jaipur. Destiny: 100%. Everything was meant to be.", myNode: { name: "Gurgaon", pos: [28.4595, 77.0266] }, herNode: { name: "Jaipur", pos: [26.8549, 75.8243] }, dist: "0km (Sync)" }
];

// --- HELPER: AUTOMATIC ZOOM CONTROLLER ---
function MapController({ myPos, herPos }) {
    const map = useMap();

    useEffect(() => {
        if (myPos && herPos) {
            // Force the map to recognize its container size (crucial for Bento grids)
            map.invalidateSize();

            // Create bounds that encompass both points
            const bounds = L.latLngBounds([myPos, herPos]);

            // padding: [20, 20] ensures markers aren't cut off by the edge
            // maxZoom: 12 prevents the map from zooming too far in when markers are on top of each other
            map.flyToBounds(bounds, {
                padding: [25, 25],
                duration: 1.5,
                maxZoom: 10
            });
        }
    }, [myPos, herPos, map]);

    return null;
}

const createIcon = (color) => L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px ${color}aa;"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6]
});

export default function MemoryMap({ onComplete }) {
    const [step, setStep] = useState(0);
    const current = CHAPTERS[step];

    useEffect(() => {
        if (step === CHAPTERS.length - 1) {
            const timer = setTimeout(() => { if (onComplete) onComplete(); }, 2000);
            return () => clearTimeout(timer);
        }
    }, [step, onComplete]);

    const nextStep = () => { if (step < CHAPTERS.length - 1) setStep(s => s + 1); };

    return (
        <div className="flex flex-col h-full min-h-0 overflow-hidden">
            {/* DESTINY MONITOR */}
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-xl shrink-0 mb-3">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-[8px] font-mono text-pink-400 uppercase tracking-widest mb-0.5">Step {step + 1}: {current.title}</p>
                        <h2 className="text-base font-black text-white leading-none">{current.dist} separation</h2>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-black text-white tabular-nums leading-none">{((step + 1) / 5 * 100).toFixed(0)}%</p>
                        <p className="text-[7px] font-mono text-slate-500 uppercase">Sync</p>
                    </div>
                </div>
                <div className="w-full h-1 bg-slate-800 mt-3 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${((step + 1) / 5) * 100}%` }} className="h-full bg-pink-500 shadow-[0_0_10px_#ec4899]" />
                </div>
            </div>

            {/* MAP MODULE */}
            <div className="relative h-[240px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner z-0 shrink-0 mb-3">
                <MapContainer
                    center={[21.0, 78.0]}
                    zoom={4}
                    zoomControl={false}
                    style={{ height: '100%', width: '100%' }}
                >
                    <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />

                    {/* The Zoom Controller now handles invalidation and bounds correctly */}
                    <MapController myPos={current.myNode.pos} herPos={current.herNode.pos} />

                    {/* Draw historical path up to the current chapter */}
                    <Polyline positions={CHAPTERS.slice(0, step + 1).map(c => c.myNode.pos)} pathOptions={{ color: '#6366f1', weight: 2, dashArray: '4, 8', opacity: 0.6 }} />
                    <Polyline positions={CHAPTERS.slice(0, step + 1).map(c => c.herNode.pos)} pathOptions={{ color: '#ec4899', weight: 2, dashArray: '4, 8', opacity: 0.6 }} />

                    {/* Both Current Node Markers */}
                    <Marker position={current.myNode.pos} icon={createIcon('#6366f1')} />
                    <Marker position={current.herNode.pos} icon={createIcon('#ec4899')} />
                </MapContainer>
            </div>

            {/* LOG OUTPUT */}
            <div className="flex-grow flex flex-col min-h-0">
                <AnimatePresence mode="wait">
                    <motion.div key={step} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="bg-white p-4 rounded-2xl border border-pink-100 shadow-sm flex-grow flex flex-col justify-center relative overflow-hidden mb-3">
                        <div className="absolute top-0 left-0 w-1 h-full bg-pink-500" />
                        <p className="text-xs text-slate-500 italic leading-tight mb-3">"{current.desc}"</p>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-slate-50 p-2 rounded-xl">
                                <p className="text-[7px] font-bold text-indigo-500 uppercase">My Node</p>
                                <p className="text-[10px] font-black text-slate-800">{current.myNode.name}</p>
                            </div>
                            <div className="bg-slate-50 p-2 rounded-xl">
                                <p className="text-[7px] font-bold text-pink-500 uppercase">Her Node</p>
                                <p className="text-[10px] font-black text-slate-800">{current.herNode.name}</p>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {step < CHAPTERS.length - 1 ? (
                    <button onClick={nextStep} className="shrink-0 w-full bg-slate-900 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-pink-600 transition-all flex items-center justify-center gap-2">
                        Next Chapter <ChevronRight size={14} />
                    </button>
                ) : (
                    <div className="shrink-0 w-full bg-green-500/10 border border-green-200 text-green-600 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest text-center flex items-center justify-center gap-2">
                        <Sparkles size={14} /> Trajectories Merged
                    </div>
                )}
            </div>
        </div>
    );
}