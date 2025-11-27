function getUsers() { return JSON.parse(localStorage.getItem('users')) || []; }
function saveUsers(users) { localStorage.setItem('users', JSON.stringify(users)); }
function getLoggedInUser() { return JSON.parse(localStorage.getItem('loggedInUser')); }
function setLoggedInUser(user) { localStorage.setItem('loggedInUser', JSON.stringify(user)); }
function logoutUser() { localStorage.removeItem('loggedInUser'); }
function showToast(message, type = 'success') {
  const toastContainer = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerText = message;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
