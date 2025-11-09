// Display the email (or mobile) of the user being verified
const storedEmail = localStorage.getItem('otp_email');
document.getElementById('userEmail').textContent = storedEmail || 'No email found';

const form = document.getElementById('verifyForm');
const responseText = document.getElementById('response');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const otp = document.getElementById('otp').value.trim();
  const email = storedEmail;

  // Simple input validation before sending
  if (!otp) {
    responseText.textContent = '⚠️ Please enter your OTP code.';
    return;
  }

  if (!email) {
    responseText.textContent = '⚠️ Email not found. Please register again.';
    return;
  }

  try {
    const res = await fetch('http://127.0.0.1:8000/api/auth/verify-otp/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp })  // 👈 matches backend format
    });

    const result = await res.json();

    if (res.ok) {
      responseText.textContent = '✅ OTP verified successfully!';
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1500);
    } else {
      // Show backend error clearly
      const errorMsg =
        result.error ||
        result.detail ||
        (result.message ? result.message : '❌ Invalid or expired OTP.');
      responseText.textContent = errorMsg;
    }
  } catch (error) {
    console.error('Verification error:', error);
    responseText.textContent = '⚠️ Network or server error: ' + error.message;
  }
});
