// Base URL of the Express API (set in docker-compose via VITE_API_URL)
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
