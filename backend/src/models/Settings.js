import mongoose from 'mongoose'

const settingsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true },
  remindersEnabled: { type: Boolean, default: true },
  snoozeUntil: { type: Date, default: null },
}, { timestamps: true })

export const Settings = mongoose.model('Settings', settingsSchema)


