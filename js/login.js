const loginForm = document.getElementById('loginForm');
const otpSection = document.getElementById('otpSection');
let currentUser = null;

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) { showToast('Invalid email or password', 'error');
     return; }

  currentUser = user;
  otpSection.style.display = 'block';
  showToast('Enter OTP sent to your email', 'success');
});

document.getElementById('verifyOtp').addEventListener('click', () => {
  const otp = document.getElementById('otp').value;
  if (otp === currentUser.otp) {
    setLoggedInUser(currentUser);
    showToast('Login successful!', 'success');
    window.location.href = 'dashboard.html';
  } else { showToast('Invalid OTP', 'error'); }
});
