// src/lib/api/index.ts

const API_BASE_URL = "https://api.corpus.swecha.org";

/**
 * Retrieves the authentication token from localStorage.
 * @returns The token string or null if not found.
 */
const getToken = (): string | null => {
  // We'll store the token in localStorage for this example
  return localStorage.getItem("accessToken");
};

/**
 * A generic API client function that handles requests to the backend.
 * @param endpoint The API endpoint to call (e.g., '/api/v1/users').
 * @param options Standard fetch options (method, body, etc.).
 * @returns A promise that resolves with the JSON response.
 */
export const apiClient = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const token = getToken();
  const headers = new Headers(options.headers || {});
  
  if (!headers.has("Content-Type")) {
    headers.append("Content-Type", "application/json");
  }

  if (token) {
    headers.append("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    // Try to parse the error response from the API
    const errorData = await response.json().catch(() => ({
      detail: `HTTP error! status: ${response.status}`,
    }));
    throw new Error(errorData.detail || "An unknown API error occurred");
  }

  // Handle responses that don't have a body (e.g., HTTP 204)
  const contentType = response.headers.get("content-type");
  if (response.status === 204 || !contentType || !contentType.includes("application/json")) {
    return null as T;
  }

  return response.json();
};