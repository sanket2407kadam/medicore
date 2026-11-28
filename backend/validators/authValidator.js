module.exports = ({ name, email, password, role, specialization }) => {
  if (!name || !email || !password || !role) return 'Name, email, password and role are required';
  if (!/\S+@\S+\.\S+/.test(email)) return 'Enter a valid email address';
  if (password.length < 6) return 'Password must be at least 6 characters';
  if (!['patient', 'doctor'].includes(role)) return 'Role must be patient or doctor';
  if (role === 'doctor' && !specialization) return 'Specialization is required for doctors';
  return null;
};