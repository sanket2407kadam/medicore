module.exports = (error, req, res, next) => {
  console.error(error);
  const status = error.statusCode || (error.name === 'ValidationError' ? 400 : 500);
  res.status(status).json({ message: error.message || 'Server error' });
};