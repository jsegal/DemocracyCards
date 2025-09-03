export function isAuthenticated(): boolean {
  // Check if admin is authenticated via session cookie
  // This is a client-side check - actual auth is validated server-side
  return document.cookie.includes('connect.sid');
}

export function getAuthStatus(): Promise<{ authenticated: boolean; pending2FA: boolean }> {
  return fetch('/api/admin/auth-status', { credentials: 'include' })
    .then(res => res.json())
    .catch(() => ({ authenticated: false, pending2FA: false }));
}

export async function logout(): Promise<void> {
  await fetch('/api/admin/logout', { 
    method: 'POST', 
    credentials: 'include' 
  });
}
