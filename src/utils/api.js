export const API_BASE = import.meta.env.VITE_API_BASE || "/api/api";

export const getAdminToken = () => localStorage.getItem("admin_token");

export const authHeaders = () => {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// export const API_BASE =
//   import.meta.env.VITE_API_BASE || "http://localhost:8002/api";

// export const getAdminToken = () =>
//   localStorage.getItem("admin_token");

// export const authHeaders = () => {
//   const token = getAdminToken();
//   return token ? { Authorization: `Bearer ${token}` } : {};
// };