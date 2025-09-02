import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import RegisterTeacher from './pages/RegisterTeacher.jsx'
import UsersPage from './pages/UsersPage.jsx'
import TeachersPage from './pages/TeachersPage.jsx'
import NavBar from './ui/NavBar.jsx'
import ProtectedRoute from './ui/ProtectedRoute.jsx'

export default function App() {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <NavBar />

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register-teacher" element={<RegisterTeacher />} />

        <Route path="/users" element={
          <ProtectedRoute><UsersPage /></ProtectedRoute>
        }/>
        <Route path="/teachers" element={
          <ProtectedRoute><TeachersPage /></ProtectedRoute>
        }/>
      </Routes>

      <footer className="text-center text-xs text-white/50">
        Built for the assignment • minimal, clean UI ✨
      </footer>
    </div>
  )
}
