import React from 'react';
import { X, ExternalLink, Clock, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';
import DOMPurify from 'dompurify';

const SystemDetail = ({ system, incidents, onClose }) => {
    return (
        <div
            className="fixed inset-y-0 right-0 w-full max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl z-50 flex flex-col"
        >
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50 backdrop-blur-md sticky top-0">
                <div>
                    <h2 className="text-xl font-bold text-slate-100">{system}</h2>
                    <p className="text-sm text-slate-400">Incident History</p>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-700"
                >
                    <X size={20} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                {incidents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                        <CheckCircle2 size={48} className="text-emerald-500/20" />
                        <p className="text-slate-400">No incidents recorded for this period.</p>
                    </div>
                ) : (
                    incidents.map((incident, idx) => (
                        <div key={incident.id || idx} className="relative pl-6 pb-2 border-l-2 border-slate-800 last:border-0">
                            {/* Timeline Dot */}
                            <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-slate-900 ${incident.status === 'ongoing'
                                ? (incident.incident_type === 'incident' ? 'bg-red-500' : 'bg-blue-500')
                                : 'bg-emerald-500'
                                }`} />

                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                                        <Clock size={10} />
                                        {format(new Date(incident.published_time), 'MMM d, h:mm a')}
                                    </span>
                                    <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${incident.incident_type === 'incident' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
                                        }`}>
                                        {incident.incident_type}
                                    </span>
                                </div>

                                <h4
                                    className="font-bold text-slate-100 leading-tight"
                                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(incident.title) }}
                                />
                                <div
                                    className="text-slate-400 text-sm leading-relaxed status-content"
                                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(incident.description) }}
                                />

                                <div className="pt-2 flex items-center gap-4">
                                    <span className={`text-xs font-semibold ${incident.status === 'resolved' ? 'text-emerald-400' : 'text-amber-400'
                                        }`}>
                                        Status: {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
                                    </span>
                                    {incident.link && (
                                        <a
                                            href={incident.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-cyan-500 hover:text-cyan-400 flex items-center gap-1 transition-colors"
                                        >
                                            Official Page <ExternalLink size={12} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SystemDetail;
