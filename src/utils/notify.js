import { formatDate } from './helpers'

// ─────────────────────────────────────────────────────────────────────────
// E-mail notification to the class's teachers when an observation is
// published. Uses EmailJS (free, works straight from the browser — the app
// has no server). Configure in .env / Vercel:
//   VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
// Template variables available in the EmailJS template:
//   {{to_email}} {{to_name}} {{class_name}} {{observation_date}}
//   {{observer_name}} {{total_marks}} {{portal_link}} {{teachers}}
// A failed e-mail never blocks publishing.
// ─────────────────────────────────────────────────────────────────────────
const URL = 'https://api.emailjs.com/api/v1.0/email/send'

export const emailConfigured = () =>
  !!(import.meta.env.VITE_EMAILJS_SERVICE_ID &&
     import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
     import.meta.env.VITE_EMAILJS_PUBLIC_KEY)

// teachers: [{ name, email }]  → returns { sent, failed, skipped }
export async function notifyTeachersOfPublishedObservation({ teachers, observation }) {
  const result = { sent: 0, failed: 0, skipped: false }
  if (!emailConfigured()) { result.skipped = true; return result }

  const recipients = (teachers || []).filter(t => t?.email)
  const teacherLine = (teachers || []).map(t => t.name).filter(Boolean).join(' & ')

  await Promise.all(recipients.map(async (t) => {
    try {
      const res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id:  import.meta.env.VITE_EMAILJS_SERVICE_ID,
          template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          user_id:     import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
          template_params: {
            to_email: t.email,
            to_name: t.name || 'Teacher',
            class_name: observation.classDisplayName || '',
            observation_date: formatDate(observation.date),
            observer_name: observation.observerName || '',
            total_marks: observation.totalMarks != null ? `${Math.round(observation.totalMarks * 10) / 10} / 60` : '',
            teachers: teacherLine,
            portal_link: window.location.origin,
          },
        }),
      })
      if (res.ok) result.sent++; else result.failed++
    } catch {
      result.failed++
    }
  }))
  return result
}
