import { useEffect, useState } from 'react'
import api from '../lib/api.js'

export default function UsersPage() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/users')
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
      <h1 className="text-xl font-semibold mb-3">Users</h1>
      {loading ? <p>Loading...</p> : err ? <p className="text-red-300">{err}</p> : (
        <table className="table">
          <thead>
            <tr className="opacity-70 text-sm">
              <th>ID</th><th>Email</th><th>Name</th><th>Created</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="bg-white/5 rounded-xl">
                <td>{r.id}</td>
                <td>{r.email}</td>
                <td>{r.first_name} {r.last_name}</td>
                <td>{new Date(r.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
