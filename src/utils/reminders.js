// Reminder manager with toggle and snooze

const KEY_ENABLED = 'chsf_reminders_enabled'
const KEY_LAST = 'chsf_last_reminder'
const KEY_SNOOZE_UNTIL = 'chsf_snooze_until'
let syncApi = null
export const THREE_HOURS = 3 * 60 * 60 * 1000
const THROTTLE = 30 * 1000

function now() { return Date.now() }

export function isSupported() { return 'Notification' in window }

export function isEnabled() {
  const v = localStorage.getItem(KEY_ENABLED)
  return v === null ? true : v === 'true'
}

export function setEnabled(flag) {
  localStorage.setItem(KEY_ENABLED, String(!!flag))
  if (syncApi) syncApi.save(getSettings())
}

export async function ensurePermission() {
  if (!isSupported()) return 'denied'
  if (Notification.permission === 'default') {
    try { return await Notification.requestPermission() } catch { return 'denied' }
  }
  return Notification.permission
}

export function triggerReminder() {
  if (!isSupported()) return false
  if (!isEnabled() || Notification.permission !== 'granted') return false
  const last = parseInt(localStorage.getItem(KEY_LAST) || '0', 10)
  if (now() - last < THROTTLE) return false
  const n = new Notification('🧼 Time to wash your hands and stay healthy!')
  localStorage.setItem(KEY_LAST, String(now()))
  return !!n
}

export function snooze(minutes = 30) {
  const until = now() + minutes * 60 * 1000
  localStorage.setItem(KEY_SNOOZE_UNTIL, String(until))
  if (syncApi) syncApi.save(getSettings())
}

export function initRecurring(interval = THREE_HOURS) {
  if (!isSupported()) return
  ensurePermission()
  const tick = () => {
    if (!isEnabled() || Notification.permission !== 'granted') return
    const until = parseInt(localStorage.getItem(KEY_SNOOZE_UNTIL) || '0', 10)
    if (now() < until) return
    triggerReminder()
  }
  setInterval(tick, interval)
}

function getSettings() {
  return {
    remindersEnabled: isEnabled(),
    snoozeUntil: parseInt(localStorage.getItem(KEY_SNOOZE_UNTIL) || '0', 10) || null,
  }
}

export function attachSyncAPI(api) {
  // api: { load: async()=>settings, save: async(settings)=>void }
  syncApi = api
  ;(async () => {
    try {
      const remote = await api.load()
      if (typeof remote?.remindersEnabled === 'boolean') {
        localStorage.setItem(KEY_ENABLED, String(remote.remindersEnabled))
      }
      if (remote?.snoozeUntil) {
        localStorage.setItem(KEY_SNOOZE_UNTIL, String(new Date(remote.snoozeUntil).getTime()))
      }
    } catch { /* ignore */ }
  })()
}


