// Web Notifications helper for handwashing reminders

const REMINDER_KEY = 'lastHandwashReminderAt'
const INTERVAL_MS = 3 * 60 * 60 * 1000 // 3 hours

export function canNotify() {
  return 'Notification' in window
}

export function requestPermission() {
  if (!canNotify()) return Promise.resolve('denied')
  return Notification.requestPermission()
}

export function showHandwashNotification() {
  if (!canNotify() || Notification.permission !== 'granted') return false
  const now = Date.now()
  const last = parseInt(localStorage.getItem(REMINDER_KEY) || '0', 10)
  if (now - last < 30 * 1000) {
    // throttle manual spam: 30s
    return false
  }
  const n = new Notification('🧼 Time to wash your hands!', {
    body: 'Stay healthy: wash your hands and store food safely.',
    icon: '/vite.svg',
  })
  localStorage.setItem(REMINDER_KEY, String(now))
  return !!n
}

export function initHandwashReminder() {
  if (!canNotify()) return
  if (Notification.permission === 'default') {
    Notification.requestPermission().catch(() => {})
  }
  try {
    const last = parseInt(localStorage.getItem(REMINDER_KEY) || '0', 10)
    const now = Date.now()
    const delay = Math.max(INTERVAL_MS - (now - last), 5 * 1000)
    setTimeout(function periodic() {
      if (Notification.permission === 'granted') {
        showHandwashNotification()
      }
      setTimeout(periodic, INTERVAL_MS)
    }, isNaN(delay) ? INTERVAL_MS : delay)
  } catch { /* no-op */ }
}


