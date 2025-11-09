import { LogOut, Save, Trash2 } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../utils/api.js'

export default function Profile() {
  const { user, updateProfileInfo, logout, deleteAccount } = useAuth()
  const [name, setName] = useState(user?.displayName || '')
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '')
  const [uploading, setUploading] = useState(false)

  async function onSelectPhoto(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      setUploading(true)
      const form = new FormData()
      form.append('file', file)
      const { data } = await api.post('/users/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      setPhotoURL(data.url)
      toast.success('Photo ready, click Save')
    } catch {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  async function onSave() {
    await updateProfileInfo({ displayName: name, photoURL })
  }

  async function onDelete() {
    const ok = confirm('Delete your account? This cannot be undone.')
    if (!ok) return
    await deleteAccount()
  }

  return (
    <div className="container-responsive py-10">
      <div className="max-w-xl mx-auto bg-white rounded-2xl border shadow-soft p-6">
        <h1 className="text-2xl font-extrabold mb-6">Your Profile</h1>
        <div className="flex items-center gap-4 mb-6">
          <img src={photoURL || 'https://source.unsplash.com/100x100/?user,avatar'} onError={(e)=>{e.currentTarget.src='/vite.svg'}} alt="avatar" className="h-20 w-20 rounded-full object-cover border" />
          <div>
            <div className="font-semibold">{user?.email}</div>
            <div className="text-gray-600 text-sm">UID: {user?.uid}</div>
          </div>
        </div>
        <div className="grid gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Display name</label>
            <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Profile photo</label>
            <div className="flex items-center gap-3">
              <input type="file" accept="image/*" onChange={onSelectPhoto} />
              <span className="text-sm text-gray-600">{uploading ? 'Uploading...' : ''}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={onSave} className="btn-primary flex items-center gap-2"><Save className="h-4 w-4"/> Save</button>
            <button onClick={logout} className="btn-accent flex items-center gap-2"><LogOut className="h-4 w-4"/> Logout</button>
            <button onClick={onDelete} className="inline-flex items-center justify-center rounded-lg bg-red-500 text-white px-5 py-3 font-semibold shadow-soft hover:shadow-lg hover:-translate-y-0.5 transition flex items-center gap-2"><Trash2 className="h-4 w-4"/> Delete Account</button>
          </div>
        </div>
      </div>
    </div>
  )
}


