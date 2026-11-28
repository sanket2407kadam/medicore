function saveSession(result) {
  localStorage.setItem('medicore_token', result.token);
  localStorage.setItem('medicore_user', JSON.stringify(result.user));
  MediCoreAPI.token = result.token;
}

function redirectForRole(role) {
  window.location.href = role === 'doctor'
    ? 'doctor/dashboard.html'
    : 'patient/dashboard.html';
}

function showAuthMessage(message, isError = true) {
  const element = document.getElementById('authMessage');
  if (!element) return;
  element.textContent = message;
  element.className = `auth-message ${isError ? 'error' : 'success'}`;
  element.hidden = false;
}