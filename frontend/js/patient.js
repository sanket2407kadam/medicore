async function loadPatientDashboard() {
  const [appointments, profile] = await Promise.all([
    MediCoreAPI.appointments.list(), MediCoreAPI.patient.me()
  ]);
  const items = appointments.appointments || [];
  document.getElementById('appointmentCount').textContent = items.length;
  document.getElementById('upcomingCount').textContent = items.filter(item => item.status !== 'completed' && item.status !== 'cancelled').length;
  document.getElementById('patientId').textContent = profile.patient?.patientId || '—';
  renderAppointmentTable(items.slice(0, 5), 'patientAppointmentTable');
}

function renderAppointmentTable(items, targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  if (!items.length) { target.innerHTML = '<tr><td class="empty-state" colspan="5">No appointments found</td></tr>'; return; }
  target.innerHTML = items.map(item => {
    const doctor = item.doctor?.user?.name || 'Doctor';
    return `<tr><td>${escapeHtml(doctor)}</td><td>${formatDate(item.date)}</td><td>${escapeHtml(item.time)}</td><td>${escapeHtml(item.reason || 'Consultation')}</td><td><span class="status ${statusClass(item.status)}">${escapeHtml(item.status)}</span></td></tr>`;
  }).join('');
}