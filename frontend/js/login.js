const form = document.getElementById('loginForm');
const responseText = document.getElementById('response');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    email: document.getElementById('email').value,
    password: document.getElementById('password').value
  };

  try {
    const res = await fetch('http://127.0.0.1:8000/api/auth/login/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json();

   if (res.ok) {
  responseText.textContent = 'Login successful!';
  localStorage.setItem('auth_token', result.token);
  localStorage.setItem('user_email', data.email);
  window.location.href = 'dashboard.html';
} else {
  responseText.textContent = result.detail || 'Invalid credentials';
}