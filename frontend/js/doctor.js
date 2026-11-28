async function loadDoctorDashboard() {
  const [appointments, patients] = await Promise.all([
    MediCoreAPI.appointments.list(), MediCoreAPI.patient.list()
  ]);
  const items = appointments.appointments || [];
  if (document.getElementById('appointmentCount')) document.getElementById('appointmentCount').textContent = items.length;
  if (document.getElementById('pendingCount')) document.getElementById('pendingCount').textContent = items.filter(item => item.status === 'pending').length;
  if (document.getElementById('patientCount')) document.getElementById('patientCount').textContent = (patients.patients || []).length;
  const target = document.getElementById('doctorAppointmentTable');
  if (!target) return;
  if (!items.length) { target.innerHTML = '<tr><td class="empty-state" colspan="5">No appointments scheduled</td></tr>'; return; }
  target.innerHTML = items.slice(0, 6).map(item => `<tr>
    <td>${escapeHtml(item.patient?.user?.name || 'Patient')}</td><td>${formatDate(item.date)}</td><td>${escapeHtml(item.time)}</td>
    <td><span class="status ${statusClass(item.status)}">${escapeHtml(item.status)}</span></td>
    <td><button class="portal-action" data-appointment="${item._id}" data-status="${item.status === 'pending' ? 'confirmed' : 'completed'}">${item.status === 'pending' ? 'Confirm' : 'Complete'}</button></td>
  </tr>`).join('');
  target.querySelectorAll('[data-appointment]').forEach(button => button.addEventListener('click', async () => {
    await MediCoreAPI.appointments.updateStatus(button.dataset.appointment, { status: button.dataset.status });
    loadDoctorDashboard();
  }));
}