
require('dotenv').config({
  path: require('path').join(__dirname, '.env')
});

const app = require('./app');
const connectDatabase = require('./config/database');

const port = process.env.PORT || 5000;

connectDatabase()
  .then(() => {
    app.listen(port, '0.0.0.0', () => {
      console.log(`MediCore API listening on port ${port}`);
    });
  })
  .catch(error => {
    console.error('Unable to start MediCore:', error.message);
    process.exit(1);
  });
