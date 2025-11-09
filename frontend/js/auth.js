// Reusable authentication utilities
function isAuthenticated() {
  return !!localStorage.getItem('auth_token');
}

function requireLogin() {
  if (!isAuthenticated()) {
    alert('You must log in first!');
    window.location.href = 'login.html';
  }
}

function logout() {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('user_email');
  alert('You have logged out.');
  window.location.href = 'login.html';
}
