# RozgarDirect — Fresh Local Project
Indeed-inspired daily-wage employment marketplace.

## Requirements
JDK 17+, Maven 3.8+, Node.js 18+, npm. No SQL/NoSQL server required.

## Run backend (Terminal 1)
```powershell
cd backend
mvn spring-boot:run
```
Spring Boot: http://localhost:8080
JSON data is automatically created in `backend/data/`.

## Run frontend (Terminal 2)
```powershell
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## Features
- Worker/employer registration and login, JWT + BCrypt
- Worker profile, skills, experience, expected daily/hourly/monthly wages
- Employer job posting and management
- Job search and category/location filters
- Worker discovery and wage filters
- Job applications, duplicate application prevention, shortlist/hire/reject
- Direct work offers, accept/reject, notifications
- Admin overview
- Data persists in JSON files across restarts

## JSON storage
`backend/data/users.json`, `workers.json`, `jobs.json`, `applications.json`, `offers.json`, `notifications.json`.

This is a local college-project MVP. JSON file storage is not suitable for concurrent production workloads. Admin registration is enabled only for local demonstration and must be disabled before deployment. JWT is stored in localStorage for this local demo.


## Input focus / registration note
The React form fields are defined at module scope so typing does not remount inputs after every character. Search bars are rendered as helpers to preserve cursor focus. Create account switches to the registration form and submits to `POST /api/auth/register`.
