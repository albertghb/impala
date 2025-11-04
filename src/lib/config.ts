// API Configuration
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4001/api';
export const API_BASE = API_URL.replace('/api', ''); // For image URLs

// Helper to get full image URL
export function getImageUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return `${API_BASE}${path.startsWith('/') ? path : '/' + path}`;
}

// Helper to make authenticated requests
export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token');
  const headers: HeadersInit = {
    ...(options.headers || {}),
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  // Add Content-Type for JSON requests (unless it's FormData)
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  
  const fullUrl = url.startsWith('http') ? url : `${API_URL}${url.startsWith('/') ? url : '/' + url}`;
  
  return fetch(fullUrl, {
    ...options,
    headers,
  });
}
