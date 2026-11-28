function getStoredUser() {
  try { return JSON.parse(localStorage.getItem('medicore_user') || 'null'); } catch (_) { return null; }
}

function requireSession(role) {
  const user = getStoredUser();
  if (!MediCoreAPI.token || !user) {
    window.location.href = role === 'doctor' ? '../login.html' : '../login.html';
    return null;
  }
  if (role && user.role !== role) {
    window.location.href = user.role === 'doctor' ? '../doctor/dashboard.html' : '../patient/dashboard.html';
    return null;
  }
  return user;
}

function statusClass(status) {
  return ['pending', 'cancelled'].includes(status) ? status : '';
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[character]);
}

function formatDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value));
}

function wireSidebar() {
  const button = document.querySelector('.menu-mobile');
  const sidebar = document.querySelector('.portal-sidebar');
  if (button && sidebar) button.addEventListener('click', () => sidebar.classList.toggle('open'));
  document.querySelectorAll('[data-logout]').forEach(button => button.addEventListener('click', event => {
    event.preventEvent && event.preventEvent();
    event.preventDefault();
    localStorage.removeItem('medicore_token');
    localStorage.removeItem('medicore_user');
    window.location.href = '../login.html';
  }));
  const user = getStoredUser();
  document.querySelectorAll('[data-user-name]').forEach(element => element.textContent = user?.name || 'MediCore user');
  document.querySelectorAll('[data-user-role]').forEach(element => element.textContent = user?.role || '');
}
