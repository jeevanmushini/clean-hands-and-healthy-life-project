import { useState } from 'react'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', pledge: false })

  function submit(e) {
    e.preventDefault()
    toast.success('✅ Thank you for your feedback!')
    setForm({ name: '', email: '', message: '', pledge: false })
  }

  return (
    <div className="container-responsive py-10">
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-6">Get in Touch or Take the Hygiene Pledge</h1>

      <form onSubmit={submit} className="relative bg-white rounded-2xl p-6 border shadow-soft max-w-2xl">
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input required value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input required type="email" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea required rows={5} value={form.message} onChange={(e)=>setForm({...form, message: e.target.value})} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={form.pledge} onChange={(e)=>setForm({...form, pledge: e.target.checked})} />
            <span>I pledge to maintain proper hygiene.</span>
          </label>
        </div>

        <button type="submit" className="btn-primary mt-6 animate-bounce">Submit</button>
      </form>
    </div>
  )
}


