import { createClient } from '@sanity/client'

const writeClient = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: 'production',
  apiVersion: '2026-04-20',
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN,
})

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { firstname, lastname, email, bachelorId } = req.body ?? {}

  if (
    typeof firstname !== 'string' ||
    typeof lastname !== 'string' ||
    typeof email !== 'string' ||
    typeof bachelorId !== 'string'
  ) {
    return res.status(400).json({ error: 'Invalid payload' })
  }

  const trimmedFirst = firstname.trim()
  const trimmedLast = lastname.trim()
  const trimmedEmail = email.trim()

  if (!trimmedFirst || !trimmedLast || !trimmedEmail) {
    return res.status(400).json({ error: 'First name, last name, and email are required.' })
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    return res.status(400).json({ error: 'Invalid email format.' })
  }
  if (!bachelorId) {
    return res.status(400).json({ error: 'Bachelor program is required.' })
  }

  try {
    const result = await writeClient.create({
      _type: 'student',
      firstname: trimmedFirst,
      lastname: trimmedLast,
      email: trimmedEmail,
      bachelorprogram: { _type: 'reference', _ref: bachelorId },
    })
    return res.status(200).json(result)
  } catch (err) {
    console.error('create-student failed:', err)
    return res.status(500).json({ error: 'Failed to create student' })
  }
}
