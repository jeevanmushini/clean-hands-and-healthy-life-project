import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true },
  displayName: { type: String, default: '' },
  photoURL: { type: String, default: '' },
}, { timestamps: true })

export const User = mongoose.model('User', userSchema)


