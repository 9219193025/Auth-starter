import { useState } from 'react'
import api from '../lib/api.js'
import { useNavigate } from 'react-router-dom'

export default function RegisterTeacher() {
  const [user, setUser] = useState({ email:'', first_name:'', last_name:'', password:'' })
  const [teacher, setTeacher] = useState({ university_name:'', gender:'', year_joined:'' })
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setErr(''); setMsg('')
    try {
      await api.post('/auth/register-teacher', { user, teacher })
      setMsg('User + Teacher created! Now login.')
      setTimeout(() => nav('/login'), 800)
    } catch (e) {
      setErr(e.response?.data?.error || 'Failed')
    }
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Register Teacher (single API)</h1>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={onSubmit}>
        <div className="space-y-3">
          <h2 className="font-semibold opacity-80">User Info</h2>
          <input className="input" placeholder="Email" value={user.email} onChange={e=>setUser(u=>({...u, email:e.target.value}))}/>
          <input className="input" placeholder="First name" value={user.first_name} onChange={e=>setUser(u=>({...u, first_name:e.target.value}))}/>
          <input className="input" placeholder="Last name" value={user.last_name} onChange={e=>setUser(u=>({...u, last_name:e.target.value}))}/>
          <input className="input" type="password" placeholder="Password" value={user.password} onChange={e=>setUser(u=>({...u, password:e.target.value}))}/>
        </div>
        <div className="space-y-3">
          <h2 className="font-semibold opacity-80">Teacher Info</h2>
          <input className="input" placeholder="University" value={teacher.university_name} onChange={e=>setTeacher(t=>({...t, university_name:e.target.value}))}/>
          <select className="input" value={teacher.gender} onChange={e=>setTeacher(t=>({...t, gender:e.target.value}))}>
            <option value="">Select Gender</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="O">Other</option>
          </select>
          <input className="input" placeholder="Year joined" value={teacher.year_joined} onChange={e=>setTeacher(t=>({...t, year_joined:e.target.value}))}/>
        </div>
        <div className="md:col-span-2">
          {msg && <p className="text-emerald-300 text-sm">{msg}</p>}
          {err && <p className="text-red-300 text-sm">{err}</p>}
          <button className="btn w-full" type="submit">Create</button>
        </div>
      </form>
    </div>
  )
}
