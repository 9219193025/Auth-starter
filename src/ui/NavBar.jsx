import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

export default function NavBar() {
  const { user, logout } = useAuth()
  const loc = useLocation()

  return (
    <div className="flex items-center justify-between card">
      <div className="flex items-center gap-3">
        <div className="text-lg font-semibold">🎓 Auth + Teachers</div>
        <nav className="flex gap-3 text-sm">
          <Link className="link" to="/register">Register</Link>
          <Link className="link" to="/login">Login</Link>
          <Link className="link" to="/register-teacher">Register Teacher</Link>
          <Link className="link" to="/users">Users</Link>
          <Link className="link" to="/teachers">Teachers</Link>
        </nav>
      </div>
      <div className="text-sm">
        {user ? (
          <div className="flex items-center gap-3">
            <span className="opacity-80">Hi, {user.first_name}</span>
            <button className="btn" onClick={logout}>Logout</button>
          </div>
        ) : (
          <span className="opacity-70">Not logged in</span>
        )}
      </div>
    </div>
  )
}
