async function loadDoctorsForBooking() {
  const select = document.getElementById('doctorSelect');
  if (!select) return;
  const data = await MediCoreAPI.doctors.list();
  select.innerHTML = '<option value="">Select a doctor</option>' + (data.doctors || []).map(doctor =>
    `<option value="${doctor._id}">${escapeHtml(doctor.user?.name || 'Doctor')} — ${escapeHtml(doctor.specialization)}</option>`
  ).join('');
}

async function submitAppointment(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const body = Object.fromEntries(form.entries());
  const message = document.getElementById('bookingMessage');
  try {
    await MediCoreAPI.appointments.create(body);
    if (message) { message.hidden = false; message.className = 'auth-message success'; message.textContent = 'Appointment request submitted.'; }
    event.currentTarget.reset();
  } catch (error) {
    if (message) { message.hidden = false; message.className = 'auth-message error'; message.textContent = error.message; }
  }
}