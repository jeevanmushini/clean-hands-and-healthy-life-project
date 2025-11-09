import bcrypt from 'bcryptjs'
import express from 'express'
import { signToken } from '../middleware/auth.js'
import { User } from '../models/User.js'

const router = express.Router()

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'Missing fields' })
    const existing = await User.findOne({ email })
    if (existing) return res.status(409).json({ error: 'Email already in use' })
    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({ email, passwordHash, displayName: name || '' })
    const token = signToken(user._id.toString())
    res.json({ token, user: toClientUser(user) })
  } catch (e) {
    res.status(500).json({ error: 'Signup failed' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ error: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
    const token = signToken(user._id.toString())
    res.json({ token, user: toClientUser(user) })
  } catch {
    res.status(500).json({ error: 'Login failed' })
  }
})

function toClientUser(u) {
  return { uid: u._id.toString(), email: u.email, displayName: u.displayName, photoURL: u.photoURL }
}

export default router


