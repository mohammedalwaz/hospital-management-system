# Hospital Management System

A complete Hospital Management System web application built with Express, vanilla JavaScript, and JSON file storage for modular hospital operations.

## Tech Stack

- Node.js
- Express
- CORS
- Vanilla HTML, CSS, and JavaScript
- JSON file storage

## Features

- Administrator login
- Patient management
- Doctor management
- Appointment scheduling
- Billing system
- Medical records management
- Dashboard with operational metrics

## Project Structure

```text
hospital-management-system/
|-- backend/
|   |-- controllers/
|   |-- data/
|   |-- routes/
|   |-- utils/
|   `-- server.js
|-- database/
|   `-- hospital.json
|-- frontend/
|   |-- css/
|   |   `-- style.css
|   |-- js/
|   |   `-- main.js
|   |-- appointments.html
|   |-- billing.html
|   |-- dashboard.html
|   |-- doctors.html
|   |-- index.html
|   |-- patients.html
|   `-- records.html
|-- package.json
`-- render.yaml
```

## Database Schema

The JSON database contains these collections:

- `users`
- `patients`
- `doctors`
- `appointments`
- `bills`
- `medicalRecords`

### Relationships

- `appointments.patientId -> patients.id`
- `appointments.doctorId -> doctors.id`
- `bills.patientId -> patients.id`
- `bills.appointmentId -> appointments.id`
- `medicalRecords.patientId -> patients.id`
- `medicalRecords.doctorId -> doctors.id`

## API Routes

- `POST /api/login`
- `GET /api/dashboard`
- `GET /api/lookups`
- `GET|POST /api/patients`
- `GET|PUT|DELETE /api/patients/:id`
- `GET|POST /api/doctors`
- `GET|PUT|DELETE /api/doctors/:id`
- `GET|POST /api/appointments`
- `GET|PUT|DELETE /api/appointments/:id`
- `GET|POST /api/bills`
- `GET|PUT|DELETE /api/bills/:id`
- `GET|POST /api/records`
- `GET|PUT|DELETE /api/records/:id`

## Run Locally

1. Install dependencies with `npm install`
2. Start the server with `npm start`
3. Open `http://localhost:3000`
4. Login with username `admin` and password `admin`

## Deploy on Render

1. Push the project to GitHub.
2. Create a new Render Web Service.
3. Connect the repository.
4. Use build command `npm install`
5. Use start command `npm start`
6. Deploy

Render will provide the `PORT` environment variable automatically.
