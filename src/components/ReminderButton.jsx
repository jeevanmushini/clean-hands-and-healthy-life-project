import { Bell, BellOff, Clock } from 'lucide-react'
import { useEffect } from 'react'
import api from '../utils/api.js'
import { attachSyncAPI, ensurePermission, isEnabled, setEnabled, snooze, triggerReminder } from '../utils/reminders.js'

export default function ReminderButton() {
  useEffect(() => {
    attachSyncAPI({
      load: async () => {
        try { const { data } = await api.get('/settings/reminders'); return data.settings } catch { return null }
      },
      save: async (settings) => {
        try { await api.put('/settings/reminders', settings) } catch {}
      }
    })
  }, [])
  async function handleClick() {
    const perm = await ensurePermission()
    if (perm === 'granted') triggerReminder()
  }

  function handleSnooze() {
    snooze(30)
  }

  function toggle() {
    setEnabled(!isEnabled())
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 grid gap-2 justify-items-end">
      <div className="bg-white border rounded-xl shadow-soft overflow-hidden">
        <button onClick={handleClick} className="px-3 py-2 flex items-center gap-2 hover:bg-secondary transition"><Bell className="h-4 w-4"/> Remind now</button>
        <button onClick={handleSnooze} className="px-3 py-2 flex items-center gap-2 hover:bg-secondary transition"><Clock className="h-4 w-4"/> Snooze 30m</button>
        <button onClick={toggle} className="px-3 py-2 flex items-center gap-2 hover:bg-secondary transition">{isEnabled() ? <><BellOff className="h-4 w-4"/> Turn off</> : <><Bell className="h-4 w-4"/> Turn on</>}</button>
      </div>
      <button
        onClick={handleClick}
        className="h-12 w-12 rounded-full bg-primary text-white shadow-soft hover:shadow-lg hover:scale-105 grid place-items-center transition"
        aria-label="Handwashing Reminder"
        title="Don't forget to wash your hands!"
      >
        <Bell className="h-5 w-5" />
      </button>
    </div>
  )
}


