export function isTokenExpired(token) {
  if (!token) return true;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiry = payload.exp * 1000; // exp is in seconds, convert to ms
    return Date.now() > expiry;
  } catch {
    return true; // If decoding fails, treat as expired
  }
}