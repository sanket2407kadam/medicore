# MediCore

MediCore is a full-stack healthcare appointment platform for patients and doctors.

## Features

- Patient and doctor registration and login
- Role-based protected APIs
- Doctor discovery and profiles
- Appointment booking and status management
- Patient profiles and medical records
- Prescription viewing and creation
- Responsive public website and portal interfaces

## Local setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start MongoDB locally, or set `MONGO_URI` in `backend/.env`.
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:5000/frontend/index.html`.

The frontend can also be served with any static server. Ensure the API at `http://localhost:5000` is running.

## GitHub and Render deployment

1. Push this repository to GitHub.
2. In Render, create a new Blueprint and select the GitHub repository.
3. Set `MONGO_URI` to a MongoDB Atlas connection string.
4. Render will deploy the API and the frontend together using `render.yaml`.

The public web URL will serve the homepage at `/frontend/index.html`.