module.exports = ({ doctor, date, time }) => {
  if (!doctor || !date || !time) return 'Doctor, date and time are required';
  if (Number.isNaN(new Date(date).getTime())) return 'Enter a valid appointment date';
  return null;
};