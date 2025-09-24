import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const checkInTicket = async (ticketReference) => {
    const response = await api.post('/tickets/check-in', { ticketReference });
    return response.data;
};

export const getAllTickets = async () => {
    const response = await api.get('/tickets');
    return response.data;
};

export const getDashboardStats = async () => {
    const response = await api.get('/tickets/dashboard');
    return response.data;
};

export const seedTickets = async () => {
    const response = await api.post('/tickets/seed');
    return response.data;
};

export const getQrCodeByReference = async (reference) => {
    const response = await api.get(`/tickets/${reference}/qr-code`);
    return response.data;
};

export default api;