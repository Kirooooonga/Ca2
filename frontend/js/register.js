const form = document.getElementById('registerForm');
const responseText = document.getElementById('response');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    id_no: document.getElementById('id_no').value,
    full_name: document.getElementById('full_name').value,
    mobile: document.getElementById('mobile').value,
    email: document.getElementById('email').value,
    password: document.getElementById('password').value
  };

  try {
    const res = await fetch('http://127.0.0.1:8000/api/auth/register/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (res.ok) {
      responseText.textContent = result.message || 'Registration successful!';
      localStorage.setItem('otp_email', data.email);
      window.location.href = 'verify.html';
    } else {
      responseText.textContent = JSON.stringify(result);
    }
  } catch (error) {
    responseText.textContent = 'Error: ' + error.message;
  }
});
