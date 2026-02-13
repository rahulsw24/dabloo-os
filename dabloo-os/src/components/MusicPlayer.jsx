import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, AlertCircle, Volume2, ChevronRight } from 'lucide-react';

const MusicPlayer = ({ autoStart }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [loadError, setLoadError] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const audioRef = useRef(null);

    // Encode URL for safety
    const rawUrl = "/audio/Navjot Ahuja - Khat (Official Audio).mp3";
    const musicUrl = encodeURI(rawUrl);

    useEffect(() => {
        if (autoStart && audioRef.current) {
            const audio = audioRef.current;

            // Start at absolute zero
            audio.volume = 0;

            const playPromise = audio.play();

            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        setIsPlaying(true);
                        setLoadError(false);
                        // Fade in to 40% volume over 3 seconds
                        fadeAudioIn(audio, 0.4, 3000);

                        // Auto-collapse after 5 seconds
                        setTimeout(() => {
                            setIsMinimized(true);
                        }, 5000);
                    })
                    .catch(err => {
                        console.error("Playback failed:", err);
                        setIsPlaying(false);
                    });
            }
        }
    }, [autoStart]);

    // FIXED: Volume Fade Logic with Clamping
    const fadeAudioIn = (audio, targetVolume, duration) => {
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // --- THE FIX: Clamp value between 0 and 1 to prevent IndexSizeError ---
            const calculatedVolume = progress * targetVolume;
            audio.volume = Math.min(Math.max(calculatedVolume, 0), 1);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    };

    const togglePlay = (e) => {
        e.stopPropagation();
        if (!audioRef.current) return;
        if (isPlaying) audioRef.current.pause();
        else audioRef.current.play();
        setIsPlaying(!isPlaying);
    };

    return (
        <div className="fixed bottom-6 left-6 z-[6000]">
            <audio
                ref={audioRef}
                src={musicUrl}
                loop
                onError={() => setLoadError(true)}
            />

            <AnimatePresence mode="wait">
                {isMinimized ? (
                    <motion.button
                        key="minimized"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        whileHover={{ scale: 1.1 }}
                        onClick={() => setIsMinimized(false)}
                        className={`w-12 h-12 rounded-full backdrop-blur-xl border border-white/20 shadow-2xl flex items-center justify-center transition-all ${isPlaying ? 'bg-pink-500 shadow-pink-500/40 ring-4 ring-pink-500/10' : 'bg-slate-900/80 text-slate-400'
                            }`}
                    >
                        {isPlaying ? (
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                <Music size={18} className="text-white" />
                            </motion.div>
                        ) : (
                            <Music size={18} />
                        )}
                    </motion.button>
                ) : (
                    <motion.div
                        key="expanded"
                        initial={{ opacity: 0, x: -50, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -50, scale: 0.9 }}
                        className="flex items-center gap-3 bg-white/10 backdrop-blur-2xl p-2 pr-5 rounded-full border border-white/20 shadow-2xl"
                    >
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={togglePlay}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${loadError ? 'bg-red-500' : isPlaying ? 'bg-pink-500' : 'bg-slate-800'
                                }`}
                        >
                            {loadError ? <AlertCircle size={16} className="text-white" /> : isPlaying ? (
                                <div className="flex gap-0.5 items-end h-3">
                                    {[0.4, 0.9, 0.3, 0.7].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            animate={{ height: ["20%", "100%", "20%"] }}
                                            transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                            className="w-0.5 bg-white rounded-full"
                                        />
                                    ))}
                                </div>
                            ) : (
                                <Volume2 size={16} className="text-slate-400" />
                            )}
                        </motion.button>

                        <div className="flex flex-col min-w-[120px]">
                            <p className="text-[8px] font-mono text-pink-500 uppercase leading-none mb-1 font-black tracking-tighter">System_Audio</p>
                            <p className="text-[10px] font-black text-slate-800 leading-none tracking-tight">Khat - Navjot Ahuja</p>
                        </div>

                        <button
                            onClick={() => setIsMinimized(true)}
                            className="ml-2 p-1 hover:bg-black/5 rounded-full transition-colors text-slate-400"
                        >
                            <ChevronRight size={14} className="rotate-180" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MusicPlayer;