const API_URL = "http://localhost:3000";

export async function apiFetch(
  url: string,
  options?: RequestInit
) {

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  const res = await fetch(API_URL + url, {

    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },

    ...options,

  });

  return res.json();
}