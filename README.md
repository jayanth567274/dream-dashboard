# 🚀 AI Job Tracker

AI Job Tracker is a **full-stack SaaS web application** that helps job seekers organize and optimize their job search process.
It allows users to track job applications, generate AI-powered cover letters, analyze resumes for ATS optimization, and manage interview schedules.

The application is built with **React, Spring Boot, PostgreSQL, and OpenAI APIs** to provide a modern and scalable developer-grade solution.

---

# 🌐 Live Demo

Frontend: https://your-vercel-link.vercel.app
Backend API: https://your-backend-url.render.com

---

# ✨ Features

### 📊 Job Application Tracker

* Add, edit, and manage job applications
* Track status (Applied, Interview, Offer, Rejected)
* Store company, role, location, and application links
* Organized dashboard view

### 🤖 AI Resume Analyzer

Upload your resume and get AI-powered insights:

* ATS compatibility score
* Strengths and weaknesses
* Missing keywords
* Suggestions for improvement

### ✉️ AI Cover Letter Generator

Generate customized cover letters using AI.

Input:

* Company name
* Job role
* Job description

Output:

* Professional AI-generated cover letter
* Copy or download as PDF

### 📅 Interview Tracker

Schedule and track interviews.

Features:

* Interview calendar
* Online / onsite interview type
* Notes and reminders

### 📈 Analytics Dashboard

Track job search performance with analytics:

* Applications per month
* Interview success rate
* Offer conversion rate

### 🔔 Notifications

* Interview reminders
* Follow-up reminders for applications

---

# 🛠 Tech Stack

## Frontend

* React
* TypeScript
* Tailwind CSS
* React Router
* Chart.js

## Backend

* Spring Boot
* Java
* REST APIs
* JWT Authentication
* BCrypt password hashing

## Database

* PostgreSQL

## AI Integration

* OpenAI API

## Deployment

* Frontend → Vercel
* Backend → Render / Railway
* Database → PostgreSQL

---

# 🏗 System Architecture

Frontend (React + Tailwind)
⬇
REST API (Spring Boot)
⬇
PostgreSQL Database
⬇
OpenAI API Integration

---

# 📂 Project Structure

```
AI-Job-Tracker
│
├── frontend
│   ├── components
│   ├── pages
│   ├── hooks
│   ├── services
│   └── App.tsx
│
├── backend
│   ├── controller
│   ├── service
│   ├── repository
│   ├── model
│   └── config
│
├── database
│   └── schema.sql
│
└── README.md
```

---

# 🔐 Authentication

Authentication is implemented using **JWT tokens**.

Features:

* Secure login & signup
* Password hashing with BCrypt
* Protected routes
* Session-based authentication

---

# 📡 API Endpoints

## Authentication

POST `/api/auth/register`

POST `/api/auth/login`

---

## Job Applications

GET `/api/jobs`

POST `/api/jobs`

PUT `/api/jobs/{id}`

DELETE `/api/jobs/{id}`

---

## AI Features

POST `/api/ai/resume-analysis`

POST `/api/ai/cover-letter`

---

## Interviews

POST `/api/interviews`

GET `/api/interviews`

---

# 🗄 Database Schema

## Users

| Field      | Type      |
| ---------- | --------- |
| id         | UUID      |
| name       | String    |
| email      | String    |
| password   | String    |
| created_at | Timestamp |

---

## Applications

| Field        | Type   |
| ------------ | ------ |
| id           | UUID   |
| user_id      | UUID   |
| company      | String |
| role         | String |
| location     | String |
| status       | String |
| date_applied | Date   |
| notes        | Text   |

---

## Interviews

| Field          | Type      |
| -------------- | --------- |
| id             | UUID      |
| user_id        | UUID      |
| company        | String    |
| role           | String    |
| interview_date | Timestamp |
| interview_type | String    |
| notes          | Text      |

---

# ⚙️ Installation

## 1️⃣ Clone the Repository

```
git clone https://github.com/your-username/ai-job-tracker.git
cd ai-job-tracker
```

---

## 2️⃣ Setup Frontend

```
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 3️⃣ Setup Backend

```
cd backend
mvn spring-boot:run
```

Backend runs on:

```
http://localhost:8080
```

---

## 4️⃣ Configure Environment Variables

Create a `.env` file.

```
OPENAI_API_KEY=your_openai_key
DATABASE_URL=postgresql_url
JWT_SECRET=your_secret
```

---

# 📸 Screenshots

### Dashboard

Track applications and job search progress.

### Resume Analyzer

AI-powered resume analysis and ATS scoring.

### Cover Letter Generator

Generate customized AI cover letters instantly.

### Interview Tracker

Manage and schedule upcoming interviews.

---

# 🚀 Future Improvements

* Chrome extension for job application tracking
* LinkedIn job auto-import
* Email reminders
* Mobile app version
* AI interview preparation assistant

---

# 👨‍💻 Author

**Jayanth Venkata Sai**

LinkedIn: https://linkedin.com
GitHub: https://github.com

---

# ⭐ Support

If you like this project, please give it a **star ⭐ on GitHub**.
