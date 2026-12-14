# RozgarDirect

RozgarDirect is an Indeed-inspired daily-wage employment marketplace connecting workers and employers.

## Tech stack
- Frontend: React, Vite, Lucide
- Backend: Java 17, Spring Boot 3, Spring Security, JWT, BCrypt
- Data: JSON file storage (MVP/demo implementation)

## Features
- Worker and employer registration and login
- Worker profiles, skills, experience and wage preferences
- Employer job posting and management
- Job search with category and location filters
- Worker discovery and wage filters
- Job applications with duplicate-application prevention
- Shortlist, hire and reject workflows
- Direct work offers and notifications
- Admin overview

## Run locally
Requirements: JDK 17+, Maven 3.8+, Node.js 18+ and npm.

### Backend
```bash
cd backend
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm ci
npm run dev
```

## Deployment
A Render Blueprint and root multi-stage Dockerfile are included. The frontend is served by Spring Boot and calls same-origin `/api` routes. The included free Render configuration has ephemeral storage; JSON data may be lost on restart. For production, migrate to PostgreSQL and review authentication/authorization.

The sample JSON files are intentionally empty; no test accounts or user data are committed.
