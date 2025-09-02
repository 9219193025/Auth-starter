# React (Vite) — Auth UI + Tables

A small React SPA that talks to the CodeIgniter APIs. It includes:
- Register, Login, and "Register Teacher" flows
- JWT stored in `localStorage` and sent via Axios interceptor
- Pages with tables for Users and Teachers
- Tailwind CSS for quick, clean UI

## Quick Start
```bash
# inside this folder
npm install
npm run dev
# App runs at http://localhost:5173
# Make sure backend is at http://localhost:8080 or set VITE_API_BASE_URL
```

## Configure API Base
Create `.env` (or `.env.local`) with:
```
VITE_API_BASE_URL=http://localhost:8080
```

> The app expects CodeIgniter routes under `/api` (e.g., `/api/auth/login`).

## Pages
- `/register`
- `/login`
- `/register-teacher`
- `/users` (protected)
- `/teachers` (protected)
