# Job Portal Web Application

A professional full-stack Job Portal built with Spring Boot (Backend) and React (Frontend).

## Features

### Recruiter
- Register & Login
- Post new job openings
- View and manage posted jobs
- Review candidates who applied
- Accept or Reject applications

### Candidate
- Register & Login
- Browse all available jobs
- View detailed job descriptions
- Apply for jobs
- Track application status

## Tech Stack
- **Frontend**: React (Vite), Axios, React Router, Vanilla CSS
- **Backend**: Java 17+, Spring Boot 3, Spring Security (JWT), Spring Data JPA
- **Database**: MySQL

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Node.js & NPM
- MySQL Server

### Database Setup
1. Create a database named `jobportal_db`.
2. Update `backend/src/main/resources/application.properties` with your MySQL username and password (default is root/root).

### Running the Backend
1. Navigate to the `backend` folder.
2. Run `mvn spring-boot:run`.
3. The API will be available at `http://localhost:8080`.

### Running the Frontend
1. Navigate to the `frontend` folder.
2. Run `npm install` (first time only).
3. Run `npm run dev`.
4. Open the link provided by Vite (usually `http://localhost:5173`).

## API Endpoints

### Auth
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Authenticate and get JWT

### Jobs
- `GET /api/jobs/public/all` - List all jobs
- `GET /api/jobs/public/{id}` - Get job details
- `POST /api/jobs/recruiter/create` - Post new job (Recruiter only)
- `GET /api/jobs/recruiter/my-jobs` - Get recruiter's postings (Recruiter only)
- `DELETE /api/jobs/recruiter/delete/{id}` - Delete job (Recruiter only)

### Applications
- `POST /api/applications/candidate/apply/{jobId}` - Apply for job (Candidate only)
- `GET /api/applications/candidate/my-applications` - View applied jobs (Candidate only)
- `GET /api/applications/recruiter/job/{jobId}` - View candidates for a job (Recruiter only)
- `PUT /api/applications/recruiter/update-status/{id}` - Update app status (Recruiter only)
