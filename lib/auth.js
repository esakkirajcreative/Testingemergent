// Authentication utilities

export function setAuthToken(token) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('authToken', token);
}

export function getAuthToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('authToken');
}

export function removeAuthToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('authToken');
}

export function isAuthenticated() {
  return !!getAuthToken();
}

export function getUserRole() {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('currentUser');
  if (!userStr) return null;
  const user = JSON.parse(userStr);
  return user.role;
}

export function hasPermission(requiredRole) {
  const currentRole = getUserRole();
  if (!currentRole) return false;
  
  const roleHierarchy = {
    'ADMIN': 3,
    'STAFF': 2,
    'STUDENT': 1
  };
  
  return roleHierarchy[currentRole] >= roleHierarchy[requiredRole];
}