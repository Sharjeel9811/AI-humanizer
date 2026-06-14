const DEV_SERVER = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_BASE = import.meta.env.PROD ? '' : DEV_SERVER;

export const api = {
  base: API_BASE,
  url: (path) => `${API_BASE}${path}`,
};
