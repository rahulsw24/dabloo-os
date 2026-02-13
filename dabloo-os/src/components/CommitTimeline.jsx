import React from 'react';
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

const LoveAnalytics = () => {
    // Radar Data: Personality Stats
    const radarData = {
        labels: ['Cuteness', 'Grammar Skills', 'Weirdness', 'Vape Efficiency', 'Patience', 'Ajeeb-di Energy'],
        datasets: [{
            label: 'Dabloo Stats',
            data: [100, 100, 95, 88, 75, 98],
            backgroundColor: 'rgba(219, 39, 119, 0.2)',
            borderColor: 'rgba(219, 39, 119, 1)',
            borderWidth: 2,
        }],
    };

    // Line Data: Monthly Happiness Trend
    const lineData = {
        labels: ['Feb', 'May', 'Aug', 'Nov', 'Feb'],
        datasets: [{
            fill: true,
            label: 'System Happiness',
            data: [80, 85, 92, 98, 100],
            borderColor: 'rgb(219, 39, 119)',
            backgroundColor: 'rgba(219, 39, 119, 0.1)',
            tension: 0.4,
        }],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            r: {
                angleLines: { display: false },
                suggestedMin: 50,
                ticks: { display: false }
            }
        },
        plugins: { legend: { display: false } }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full items-center">
            <div className="h-48">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center mb-2">Personality Spectrum</h4>
                <Radar data={radarData} options={options} />
            </div>
            <div className="h-48">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center mb-2">Stability Forecast</h4>
                <Line data={lineData} options={{ ...options, scales: { y: { display: false }, x: { grid: { display: false } } } }} />
            </div>
        </div>
    );
};

export default LoveAnalytics;