document.getElementById('signupForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const phone = document.getElementById('phone').value;
  const city = document.getElementById('city').value;
  if (!name || !email || !password || !phone || !city) { showToast('All fields are required', 'error'); return; }
  const users = getUsers();
  if (users.some(u => u.email === email)) { showToast('Email already exists', 'error'); return; }
  const newUser = { id: users.length + 1, email, password, otp: Math.floor(100000 + Math.random() * 900000).toString(), name, phone, city };
  console.log('New user details :', newUser);
  users.push(newUser);
  saveUsers(users);
  showToast('Signup successful! Please login.', 'success');
  window.location.href = 'index.html';
});
