export const API_BASE = import.meta.env.VITE_API_BASE || "/api/api";

export const getAdminToken = () => localStorage.getItem("admin_token");

export const authHeaders = () => {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// export const API_BASE =
//   import.meta.env.VITE_API_BASE || "http:localhost:8000/api" ;

// export const getAdminToken = () =>
//   localStorage.getItem("admin_token");

// export const authHeaders = () => {
//   const token = getAdminToken();
//   return token ? { Authorization: `Bearer ${token}` } : {};
// };

export const getAssetUrl = (path) => {
  if (!path) return null;
  if (path.startsWith("http") || path.startsWith("data:")) return path;
  
  const baseUrl = API_BASE.replace("/api", "");
  return `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
};