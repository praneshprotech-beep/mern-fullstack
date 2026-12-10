const API_ORIGIN = (
  import.meta.env.BACKEND_URL || import.meta.env.VITE_API_URL || ""
).trim().replace(/\/+$/, "");

export const API_BASE_URL = `${API_ORIGIN}/api`;

export default API_ORIGIN;
