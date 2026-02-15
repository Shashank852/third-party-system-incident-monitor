import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import MetricsBar from './components/MetricsBar';
import SystemCard from './components/SystemCard';
import SystemDetail from './components/SystemDetail';
import { getSystems, getIncidents, getMetrics } from './api';
import { AnimatePresence } from 'framer-motion';
import { ShieldCheck, AlertCircle } from 'lucide-react';
import './index.css';

function App() {
    const [systems, setSystems] = useState([]);
    const [incidents, setIncidents] = useState({});
    const [metrics, setMetrics] = useState({});
    const [timeFilter, setTimeFilter] = useState(24);
    const [selectedSystem, setSelectedSystem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(new Date());

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const [systemsRes, incidentsRes, metricsRes] = await Promise.all([
                getSystems(),
                getIncidents(timeFilter),
                getMetrics(timeFilter)
            ]);

            setSystems(systemsRes.data);
            setMetrics(metricsRes.data);

            // Group incidents by system
            const grouped = incidentsRes.data.reduce((acc, incident) => {
                if (!acc[incident.system_name]) {
                    acc[incident.system_name] = [];
                }
                acc[incident.system_name].push(incident);
                return acc;
            }, {});

            setIncidents(grouped);
            setLastUpdated(new Date());
        } catch (err) {
            console.error('Error fetching data:', err);
            setError('Unable to fetch incident data. Please check your connection to the backend.');
        } finally {
            setLoading(false);
        }
    }, [timeFilter]);

    useEffect(() => {
        fetchData();
        // Auto-refresh every 5 minutes
        const interval = setInterval(fetchData, 300000);
        return () => clearInterval(interval);
    }, [fetchData]);

    const handleRefresh = () => {
        fetchData();
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-slate-200 px-4 md:px-8 max-w-7xl mx-auto pb-20">
            <Header onRefresh={handleRefresh} lastUpdated={lastUpdated} timeFilter={timeFilter} />

            {error && (
                <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
                    <AlertCircle size={20} />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}

            <MetricsBar
                metrics={metrics}
                timeFilter={timeFilter}
                onFilterChange={setTimeFilter}
            />

            {loading && systems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 animate-pulse">
                    <div className="w-12 h-12 rounded-full border-4 border-slate-800 border-t-cyan-500 animate-spin" />
                    <p className="mt-4 text-slate-500 font-medium">Loading system states...</p>
                </div>
            ) : systems.length === 0 && !loading ? (
                <div className="flex flex-col items-center justify-center py-20 bg-[#1e293b] rounded-2xl border border-dashed border-slate-700">
                    <ShieldCheck size={48} className="text-emerald-500/20 mb-4" />
                    <h3 className="text-xl font-bold text-slate-100">All Systems Operational</h3>
                    <p className="text-slate-400 mt-2">No third-party issues detected in the selected timeframe.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {systems.map((system) => (
                        <SystemCard
                            key={system}
                            system={system}
                            incidents={incidents[system] || []}
                            timeFilter={timeFilter}
                            onSelect={setSelectedSystem}
                        />
                    ))}
                </div>
            )}

            <AnimatePresence>
                {selectedSystem && (
                    <SystemDetail
                        system={selectedSystem}
                        incidents={incidents[selectedSystem] || []}
                        onClose={() => setSelectedSystem(null)}
                    />
                )}
            </AnimatePresence>

            {/* Backdrop for mobile detail view */}
            {selectedSystem && (
                <div
                    onClick={() => setSelectedSystem(null)}
                    className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40"
                />
            )}
        </div>
    );
}

export default App;
