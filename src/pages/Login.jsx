import { LogIn } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  async function submit(e) {
    e.preventDefault()
    const ok = await login(form)
    if (ok) nav('/profile')
  }

  return (
    <div className="min-h-[70vh] grid place-items-center bg-soft-gradient">
      <form onSubmit={submit} className="w-full max-w-md bg-white rounded-2xl shadow-soft border p-6">
        <h1 className="text-2xl font-extrabold mb-1 flex items-center gap-2"><LogIn className="h-5 w-5"/> Login</h1>
        <p className="text-gray-600 mb-6">Welcome back! Keep your hygiene journey going.</p>
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input required type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input required type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <button type="submit" className="btn-primary hover:scale-105">Login</button>
        </div>
        <div className="text-sm mt-4">No account? <Link className="text-primary font-semibold" to="/signup">Sign up</Link></div>
      </form>
    </div>
  )
}


