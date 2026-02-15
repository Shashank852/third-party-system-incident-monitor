import React from 'react';
import { AlertCircle, Wrench, ShieldAlert, ChevronDown } from 'lucide-react';

const MetricCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-card p-4 rounded-xl border border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${color}`}>
                <Icon size={20} />
            </div>
            <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{label}</p>
                <p className="text-xl font-bold text-slate-100">{value}</p>
            </div>
        </div>
    </div>
);

const MetricsBar = ({ metrics, timeFilter, onFilterChange }) => {
    return (
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between py-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full md:w-auto flex-1">
                <MetricCard
                    icon={ShieldAlert}
                    label="Total Incidents"
                    value={metrics.incident_count_24h || 0}
                    color="bg-red-500/10 text-red-500"
                />
                <MetricCard
                    icon={Wrench}
                    label="Maintenance"
                    value={metrics.maintenance_count_24h || 0}
                    color="bg-blue-500/10 text-blue-500"
                />
                <MetricCard
                    icon={AlertCircle}
                    label="Most Unstable"
                    value={metrics.most_unstable_vendor || 'None'}
                    color="bg-amber-500/10 text-amber-500"
                />
            </div>

            <div className="relative inline-block text-left w-full md:w-auto">
                <select
                    value={timeFilter}
                    onChange={(e) => onFilterChange(Number(e.target.value))}
                    className="appearance-none bg-slate-800 text-slate-200 py-2 px-4 pr-10 rounded-lg border border-slate-700 hover:border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 cursor-pointer w-full"
                >
                    <option value={24}>Last 24 Hours</option>
                    <option value={168}>Last 7 Days</option>
                    <option value={720}>Last 30 Days</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                    <ChevronDown size={18} />
                </div>
            </div>
        </div>
    );
};

export default MetricsBar;
