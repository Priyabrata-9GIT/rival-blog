const API_URL = "http://localhost:3000";

export async function apiFetch(
  url: string,
  options?: RequestInit
) {
  const res = await fetch(API_URL + url, options);
  return res.json();
}