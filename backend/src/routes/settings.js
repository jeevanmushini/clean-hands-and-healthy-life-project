// routes/settings.js
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { Settings } from '../models/Settings.js';

const router = express.Router();

router.get('/reminders', requireAuth, async (req, res) => {
  const settings = await Settings.findOne({ userId: req.userId });
  res.json({ settings: settings || { remindersEnabled: true, snoozeUntil: null } });
});

router.put('/reminders', requireAuth, async (req, res) => {
  const { remindersEnabled, snoozeUntil } = req.body;
  const settings = await Settings.findOneAndUpdate(
    { userId: req.userId },
    { remindersEnabled, snoozeUntil },
    { new: true, upsert: true }
  );
  res.json({ settings });
});

export default router;
