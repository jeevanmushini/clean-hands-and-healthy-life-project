import express from 'express'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import { requireAuth } from '../middleware/auth.js'
import { User } from '../models/User.js'

const router = express.Router()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const uploadsDir = path.join(__dirname, '../../uploads')

const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, uploadsDir) },
  filename: function (req, file, cb) { cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g,'_')) }
})
const upload = multer({ storage })

router.get('/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.userId)
  if (!user) return res.status(404).json({ error: 'Not found' })
  res.json({ user: toClientUser(user) })
})

router.put('/profile', requireAuth, async (req, res) => {
  const { displayName, photoURL } = req.body
  const user = await User.findByIdAndUpdate(req.userId, { displayName, photoURL }, { new: true })
  res.json({ user: toClientUser(user) })
})

router.post('/upload', requireAuth, upload.single('file'), async (req, res) => {
  const url = `/uploads/${req.file.filename}`
  res.json({ url })
})

router.delete('/account', requireAuth, async (req, res) => {
  await User.findByIdAndDelete(req.userId)
  res.json({ ok: true })
})

function toClientUser(u) {
  return { uid: u._id.toString(), email: u.email, displayName: u.displayName, photoURL: u.photoURL }
}

export default router


