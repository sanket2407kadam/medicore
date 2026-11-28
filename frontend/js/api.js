const isLocalFrontend = window.location.protocol === 'file:' ||
  (['localhost', '127.0.0.1'].includes(window.location.hostname) && window.location.port !== '5000');

window.MediCoreAPI = {
  baseUrl: isLocalFrontend ? 'http://localhost:5000/api' : '/api',
  token: localStorage.getItem('medicore_token'),
  async request(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (this.token) headers.Authorization = `Bearer ${this.token}`;
    const response = await fetch(this.baseUrl + path, { ...options, headers });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || 'The request could not be completed');
    return data;
  },
  auth: {
    register(body) { return MediCoreAPI.request('/auth/register', { method: 'POST', body: JSON.stringify(body) }); },
    login(body) { return MediCoreAPI.request('/auth/login', { method: 'POST', body: JSON.stringify(body) }); },
    me() { return MediCoreAPI.request('/auth/me'); }
  },
  doctors: {
    list(params = '') { return MediCoreAPI.request('/doctors' + params); },
    update(body) { return MediCoreAPI.request('/doctors/profile', { method: 'PATCH', body: JSON.stringify(body) }); }
  },
  patient: {
    me() { return MediCoreAPI.request('/patients/me'); },
    update(body) { return MediCoreAPI.request('/patients/me', { method: 'PATCH', body: JSON.stringify(body) }); },
    list() { return MediCoreAPI.request('/patients'); }
  },
  appointments: {
    list() { return MediCoreAPI.request('/appointments'); },
    create(body) { return MediCoreAPI.request('/appointments', { method: 'POST', body: JSON.stringify(body) }); },
    updateStatus(id, body) { return MediCoreAPI.request(`/appointments/${id}/status`, { method: 'PATCH', body: JSON.stringify(body) }); }
  },
  prescriptions: {
    list() { return MediCoreAPI.request('/prescriptions'); },
    create(body) { return MediCoreAPI.request('/prescriptions', { method: 'POST', body: JSON.stringify(body) }); }
  },
  records: {
    list(patient = '') { return MediCoreAPI.request('/medical-records' + (patient ? `?patient=${patient}` : '')); },
    create(body) { return MediCoreAPI.request('/medical-records', { method: 'POST', body: JSON.stringify(body) }); }
  }
};