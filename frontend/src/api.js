import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000',
});

export const getHealth = () => api.get('/health');
export const getSystems = () => api.get('/systems');
export const getIncidents = (hours = 24) => api.get(`/incidents?hours=${hours}`);
export const getSystemIncidents = (systemName) => api.get(`/incidents/${systemName}`);
export const getMetrics = (hours = 24) => api.get(`/metrics?hours=${hours}`);
export const getVendorScore = (systemName) => api.get(`/vendor-score/${systemName}`);

export default api;
