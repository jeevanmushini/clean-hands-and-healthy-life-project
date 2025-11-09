import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const { signup } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })

  async function submit(e) {
    e.preventDefault()
    if (form.password !== form.confirm) {
      toast.error('Passwords do not match')
      return
    }
    const ok = await signup({ name: form.name, email: form.email, password: form.password })
    if (ok) nav('/profile')
  }

  return (
    <div className="min-h-[70vh] grid place-items-center bg-soft-gradient">
      <form onSubmit={submit} className="w-full max-w-md bg-white rounded-2xl shadow-soft border p-6">
        <h1 className="text-2xl font-extrabold mb-1 flex items-center gap-2"><UserPlus className="h-5 w-5"/> Sign up</h1>
        <p className="text-gray-600 mb-6">Join us to track your hygiene learning.</p>
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input required value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input required type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input required type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Confirm Password</label>
            <input required type="password" value={form.confirm} onChange={(e)=>setForm({...form, confirm:e.target.value})} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <button type="submit" className="btn-primary hover:scale-105">Create account</button>
        </div>
        <div className="text-sm mt-4">Have an account? <Link className="text-primary font-semibold" to="/login">Login</Link></div>
      </form>
    </div>
  )
}


