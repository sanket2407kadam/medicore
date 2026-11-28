const mongoose = require('mongoose');

module.exports = async function connectDatabase() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/medicore';
  await mongoose.connect(uri);
  console.log('MongoDB connected');
};