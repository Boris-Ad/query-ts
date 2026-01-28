const baseUrl = 'http://localhost:3000';

export const apiInstance = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(`${baseUrl}${url}`, { ...init, headers: { 'Content-Type': 'application/json' } });
  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return response.json();
};
