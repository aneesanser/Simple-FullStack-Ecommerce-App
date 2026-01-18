import axios from 'axios';

// Create an Axios instance without a default 'Content-Type' header.
// This allows the browser to set the appropriate multipart/form-data boundary
// when sending FormData (e.g., for image uploads). For JSON requests, Axios will
// automatically set the correct header.
const api = axios.create({
    baseURL: '/api', // Proxy handles including http://localhost:5001/api
    // No explicit headers here; let Axios handle them per request.
    withCredentials: true,
});

export default api;
