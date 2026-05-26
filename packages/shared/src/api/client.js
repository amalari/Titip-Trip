import axios from 'axios';
// Default configuration for the TitipTrip backend client
export const apiClient = axios.create({
    baseURL: process.env.API_URL || 'https://api.titiptrip.com', // fallback URL
    headers: {
        'Content-Type': 'application/json',
    },
});
// Easily add request/response interceptors for auth headers
apiClient.interceptors.request.use((config) => {
    // In a real application, retrieve bearer token here (e.g. from state/storage)
    return config;
}, (error) => {
    return Promise.reject(error);
});
