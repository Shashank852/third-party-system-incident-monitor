import React from 'react';
import { RefreshCw, Activity } from 'lucide-react';

const Header = ({ onRefresh, lastUpdated, timeFilter }) => {
    const getSubtitle = (hours) => {
        if (hours === 24) return 'Last 24 Hours Overview';
        if (hours === 168) return 'Last 7 Days Overview';
        if (hours === 720) return 'Last 30 Days Overview';
        return `Last ${hours} Hours Overview`;
    };

    return (
        <header className="flex items-center justify-between py-6 border-b border-slate-800">
            <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                    <Activity className="text-cyan-400" />
                    Third-Party Incident Monitor
                </h1>
                <p className="text-slate-400 text-sm mt-1">{getSubtitle(timeFilter)}</p>
            </div>
            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Last Sync</p>
                    <p className="text-sm font-mono text-slate-300">
                        {lastUpdated ? lastUpdated.toLocaleTimeString() : '--:--:--'}
                    </p>
                </div>
                <button
                    onClick={onRefresh}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700 active:scale-95"
                    title="Refresh Data"
                >
                    <RefreshCw size={20} className="text-slate-300" />
                </button>
            </div>
        </header>
    );
};

export default Header;
