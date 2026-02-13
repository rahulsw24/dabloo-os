import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { Award, CheckCircle } from 'lucide-react';

const WORD_MAP = [
    { word: "JAIN", row: 1, col: 1, dir: "horizontal", hint: "You hate onion and garlic more than a..." },
    { word: "VAPEDI", row: 0, col: 2, dir: "vertical", hint: "The girl who takes long pauses to vape..." },
    { word: "DABLOO", row: 4, col: 2, dir: "horizontal", hint: "Your favorite name (The OS namesake!)" },
    { word: "AJEEBDI", row: 1, col: 9, dir: "vertical", hint: "When you're being your beautiful weird self" },
    { word: "NONA", row: 5, col: 11, dir: "vertical", hint: "The name you stop being called..." },
    { word: "WOOHOO", row: 11, col: 2, dir: "horizontal", hint: "What we say when we're happy!" }
];

const GRID_SIZE = 12;

const GrammarCertificate = () => (
    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-amber-50 border-8 border-double border-amber-200 p-8 rounded-sm shadow-2xl text-center max-w-sm mx-auto"
    >
        <Award size={48} className="text-amber-600 mx-auto mb-4" />
        <h2 className="font-serif text-xl font-bold text-amber-900 border-b-2 border-amber-200 pb-2 mb-4 uppercase">Official License</h2>
        <h3 className="font-serif text-3xl text-pink-600 italic mb-4">Dabloo</h3>
        <p className="text-gray-700 italic text-xs leading-relaxed px-4">
            "For identifying grammatical bugs and preventing the usage of past-tense words after 'did'."
        </p>
        <div className="mt-8 pt-4 border-t border-amber-200 flex justify-between items-center text-[10px] font-bold opacity-60">
            <span>ID: #LOVE-214</span>
            <CheckCircle size={20} />
        </div>
    </motion.div>
);

const DablooDle = ({ onComplete, onLevelWin }) => {
    const [currentLevel, setCurrentLevel] = useState(0);
    const [solvedWords, setSolvedWords] = useState([]);
    const [currentInput, setCurrentInput] = useState("");
    const [won, setWon] = useState(false);
    const [error, setError] = useState(false);
    const inputRef = useRef(null);
    const activeWord = WORD_MAP[currentLevel];

    useEffect(() => { if (!won) inputRef.current?.focus(); }, [currentLevel, won]);

    const getCharAtCell = (r, c) => {
        for (let solved of solvedWords) {
            const m = WORD_MAP.find(w => w.word === solved);
            for (let i = 0; i < m.word.length; i++) {
                const sr = m.dir === "vertical" ? m.row + i : m.row;
                const sc = m.dir === "horizontal" ? m.col + i : m.col;
                if (sr === r && sc === c) return m.word[i];
            }
        }
        return null;
    };

    const handleKeyDown = (e) => {
        if (won) return;
        if (e.key === 'Enter') {
            let fullWord = "";
            let inputPtr = 0;
            for (let i = 0; i < activeWord.word.length; i++) {
                const r = activeWord.dir === "vertical" ? activeWord.row + i : activeWord.row;
                const c = activeWord.dir === "horizontal" ? activeWord.col + i : activeWord.col;
                const existing = getCharAtCell(r, c) || (i === 0 ? activeWord.word[0] : null);
                if (existing) fullWord += existing;
                else { fullWord += currentInput[inputPtr] || ""; inputPtr++; }
            }
            if (fullWord === activeWord.word) {
                const newSolved = [...solvedWords, activeWord.word];
                setSolvedWords(newSolved);
                setCurrentInput("");
                onLevelWin(currentLevel + 1);
                if (currentLevel < WORD_MAP.length - 1) setCurrentLevel(prev => prev + 1);
                else { setWon(true); onComplete(); }
            } else { setError(true); setTimeout(() => setError(false), 500); }
        } else if (e.key === 'Backspace') { setCurrentInput(prev => prev.slice(0, -1)); }
        else if (/^[a-zA-Z]$/.test(e.key)) {
            let gaps = 0;
            for (let i = 0; i < activeWord.word.length; i++) {
                const r = activeWord.dir === "vertical" ? activeWord.row + i : activeWord.row;
                const c = activeWord.dir === "horizontal" ? activeWord.col + i : activeWord.col;
                if (!getCharAtCell(r, c) && i !== 0) gaps++;
            }
            if (currentInput.length < gaps) setCurrentInput(prev => (prev + e.key).toUpperCase());
        }
    };

    return (
        <div className="h-full w-full flex flex-col items-center justify-center outline-none"
            tabIndex="0" onKeyDown={handleKeyDown} onClick={() => inputRef.current?.focus()}>
            <input ref={inputRef} type="text" className="absolute opacity-0 pointer-events-none" value={currentInput} onChange={() => { }} autoFocus />

            {won ? (
                <div className="flex flex-col items-center justify-center h-full w-full">
                    <Confetti numberOfPieces={200} recycle={false} style={{ position: 'absolute' }} />
                    <GrammarCertificate />
                </div>
            ) : (
                <div className="w-full flex flex-col items-center justify-center space-y-6">
                    <div className="text-center shrink-0">
                        <span className="text-pink-500 font-mono text-[10px] font-black uppercase tracking-[0.3em]">RECONSTRUCTING_MEMORY {currentLevel + 1}/6</span>
                        <p className="text-slate-800 font-black text-sm md:text-lg mt-2 italic max-w-md px-4">"{activeWord.hint}"</p>
                    </div>

                    {/* Grid scaled to fill the box without pushing boundaries */}
                    <div className={`grid grid-cols-12 gap-1 p-3 bg-white/40 rounded-[2rem] border-2 border-white shadow-2xl ${error ? 'animate-shake' : ''}`}>
                        {Array.from({ length: GRID_SIZE }).map((_, r) =>
                            Array.from({ length: GRID_SIZE }).map((_, c) => {
                                let char = "";
                                let isPath = false, isSolved = false, isHint = false;
                                WORD_MAP.forEach((m, idx) => {
                                    for (let i = 0; i < m.word.length; i++) {
                                        const currR = m.dir === "vertical" ? m.row + i : m.row;
                                        const currC = m.dir === "horizontal" ? m.col + i : m.col;
                                        if (currR === r && currC === c) {
                                            if (solvedWords.includes(m.word)) { char = m.word[i]; isSolved = true; }
                                            if (idx === currentLevel) {
                                                isPath = true;
                                                const existing = getCharAtCell(r, c) || (i === 0 ? m.word[0] : null);
                                                if (existing) char = existing;
                                                else {
                                                    let gapIdx = 0;
                                                    for (let j = 0; j < i; j++) {
                                                        const gr = m.dir === "vertical" ? m.row + j : m.row;
                                                        const gc = m.dir === "horizontal" ? m.col + j : m.col;
                                                        if (!getCharAtCell(gr, gc) && j !== 0) gapIdx++;
                                                    }
                                                    char = currentInput[gapIdx] || "";
                                                }
                                            }
                                            if (!char && i === 0) { char = m.word[0]; isHint = true; }
                                        }
                                    }
                                });

                                return (
                                    <div key={`${r}-${c}`} className={`w-7 h-7 md:w-8 md:h-8 border flex items-center justify-center text-xs md:text-sm font-black rounded-lg transition-all duration-300
                                        ${isPath ? 'border-pink-500 bg-white shadow-md scale-110 z-10' : isSolved ? 'bg-green-500 border-green-600 text-white' : char ? 'bg-white/60 border-slate-100' : 'border-transparent opacity-5'}
                                        ${isHint ? 'text-slate-300 opacity-60' : ''}
                                    `}>
                                        {char}
                                    </div>
                                );
                            })
                        )}
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono animate-pulse uppercase tracking-[0.4em] font-bold shrink-0">Type & Enter</p>
                </div>
            )}

            <style>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-10px); }
                    75% { transform: translateX(10px); }
                }
                .animate-shake { animation: shake 0.15s ease-in-out 0s 2; }
            `}</style>
        </div>
    );
};

export default DablooDle;