import { useState } from 'react'
import api from '../lib/api.js'
import { Link, useNavigate } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ email:'', first_name:'', last_name:'', password:'' })
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setErr(''); setMsg('')
    try {
      await api.post('/auth/register', form)
      setMsg('Registered! You can log in now.')
      setTimeout(() => nav('/login'), 600)
    } catch (e) {
      setErr(e.response?.data?.error || 'Registration failed')
    }
  }

  return (
    <div className="card max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Register (User)</h1>
      <form className="space-y-3" onSubmit={onSubmit}>
        <input className="input" placeholder="Email" value={form.email} onChange={e=>setForm(f=>({...f, email:e.target.value}))}/>
        <div className="grid grid-cols-2 gap-3">
          <input className="input" placeholder="First name" value={form.first_name} onChange={e=>setForm(f=>({...f, first_name:e.target.value}))}/>
          <input className="input" placeholder="Last name" value={form.last_name} onChange={e=>setForm(f=>({...f, last_name:e.target.value}))}/>
        </div>
        <input className="input" type="password" placeholder="Password" value={form.password} onChange={e=>setForm(f=>({...f, password:e.target.value}))}/>
        {msg && <p className="text-emerald-300 text-sm">{msg}</p>}
        {err && <p className="text-red-300 text-sm">{err}</p>}
        <button className="btn w-full" type="submit">Create Account</button>
      </form>
      <p className="mt-3 text-sm">Want to create both user + teacher in one shot? <Link className="link" to="/register-teacher">Register Teacher</Link></p>
    </div>
  )
}
