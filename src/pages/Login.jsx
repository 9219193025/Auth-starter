import { useState } from 'react'
import api from '../lib/api.js'
import { useAuth } from '../state/AuthContext.jsx'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('demo@example.com')
  const [password, setPassword] = useState('Password@123')
  const [error, setError] = useState('')
  const nav = useNavigate()
  const loc = useLocation()
  const { login } = useAuth()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post('/auth/login', { email, password })
      login(res.data.token, res.data.user)
      const to = loc.state?.from?.pathname || '/users'
      nav(to, { replace: true })
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    }
  }

  return (
    <div className="card max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Login</h1>
      <form className="space-y-3" onSubmit={onSubmit}>
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        {error && <p className="text-red-300 text-sm">{error}</p>}
        <button className="btn w-full" type="submit">Sign In</button>
      </form>
      <p className="mt-3 text-sm">No account? <Link className="link" to="/register">Register</Link></p>
    </div>
  )
}
