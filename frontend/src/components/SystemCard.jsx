import React from 'react';
import { ChevronRight, Calendar, AlertTriangle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const SystemCard = ({ system, incidents, timeFilter, onSelect }) => {
    // Logic to determine overall status
    const ongoingIncidents = incidents.filter(i => i.incident_type === 'incident' && i.status === 'ongoing');
    const ongoingMaintenance = incidents.filter(i => i.incident_type === 'maintenance' && i.status === 'ongoing');

    let status = 'Healthy';
    let badgeColor = 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';

    if (ongoingIncidents.length > 0) {
        status = 'Incident';
        badgeColor = 'bg-red-500/10 text-red-500 border-red-500/20';
    } else if (ongoingMaintenance.length > 0) {
        status = 'Maintenance';
        badgeColor = 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    }

    const lastIncident = incidents.length > 0 ? incidents[0] : null;

    const getTimeLabel = (hours) => {
        if (hours === 24) return '24h';
        if (hours === 168) return '7d';
        if (hours === 720) return '30d';
        return `${hours}h`;
    };

    const timeLabel = getTimeLabel(timeFilter);

    return (
        <div
            onClick={() => onSelect(system)}
            className="bg-card hover:bg-card-hover p-5 rounded-xl border border-slate-800 transition-all cursor-pointer group hover:border-slate-700 hover:shadow-lg"
        >
            <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-slate-100 group-hover:text-cyan-400 transition-colors uppercase tracking-tight">
                    {system}
                </h3>
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${badgeColor}`}>
                    {status}
                </span>
            </div>

            <div className="space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">{timeLabel} Incidents</span>
                    <span className="text-red-400 font-medium">
                        {incidents.filter(i => i.incident_type === 'incident').length}
                    </span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">{timeLabel} Maintenance</span>
                    <span className="text-blue-400 font-medium">
                        {incidents.filter(i => i.incident_type === 'maintenance').length}
                    </span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Last Issue</span>
                    <span className="text-slate-300">
                        {lastIncident
                            ? formatDistanceToNow(new Date(lastIncident.published_time), { addSuffix: true })
                            : 'None'
                        }
                    </span>
                </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800/50 flex items-center justify-between text-xs text-cyan-500 font-semibold uppercase tracking-wider">
                <span>View Timeline</span>
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
        </div>
    );
};

export default SystemCard;
