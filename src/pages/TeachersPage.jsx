import { useEffect, useState } from 'react'
import api from '../lib/api.js'

export default function TeachersPage() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/teachers')
        setRows(res.data)
      } catch (e) {
        setErr(e.response?.data?.error || 'Failed to fetch')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <div className="card">
      <h1 className="text-xl font-semibold mb-3">Teachers</h1>
      {loading ? <p>Loading...</p> : err ? <p className="text-red-300">{err}</p> : (
        <table className="table">
          <thead>
            <tr className="opacity-70 text-sm">
              <th>ID</th><th>User ID</th><th>University</th><th>Gender</th><th>Year Joined</th><th>User</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.teacher_id} className="bg-white/5 rounded-xl">
                <td>{r.teacher_id}</td>
                <td>{r.user_id}</td>
                <td>{r.university_name}</td>
                <td>{r.gender}</td>
                <td>{r.year_joined}</td>
                <td>{r.first_name} {r.last_name} ({r.email})</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
