import { NextResponse } from 'next/server'
import { appendContactRow } from '@/lib/appendGoogleSheet'
import { contactFormSchema } from '@/lib/schemas/contact'

export async function POST(request: Request) {
  const webAppUrl = process.env.GOOGLE_SHEETS_WEBAPP_URL
  const serviceAccountJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  const sheetId = process.env.GOOGLE_SHEETS_ID

  const configured = !!webAppUrl || (!!serviceAccountJson && !!sheetId)

  if (!configured) {
    const apiKeyOnly =
      !!process.env.GOOGLE_SHEETS_API_KEY && !webAppUrl && !serviceAccountJson
    return NextResponse.json(
      {
        error: apiKeyOnly
          ? 'A browser/API key cannot write to Google Sheets. Add GOOGLE_SHEETS_WEBAPP_URL (Apps Script web app) or GOOGLE_SERVICE_ACCOUNT_JSON plus GOOGLE_SHEETS_ID.'
          : 'Contact form is not configured. Set GOOGLE_SHEETS_WEBAPP_URL, or GOOGLE_SERVICE_ACCOUNT_JSON and GOOGLE_SHEETS_ID.',
      },
      { status: 503 }
    )
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const parsed = contactFormSchema.safeParse(json)
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors
    return NextResponse.json(
      { error: 'Validation failed.', fieldErrors },
      { status: 400 }
    )
  }

  const { name, email, message } = parsed.data
  const secret = process.env.CONTACT_WEBHOOK_SECRET
  const payload: {
    name: string
    email: string
    message: string
    secret?: string
  } = { name, email, message }
  if (secret) payload.secret = secret

  if (webAppUrl) {
    let upstream: Response
    try {
      upstream = await fetch(webAppUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    } catch {
      return NextResponse.json(
        { error: 'Could not reach spreadsheet service.' },
        { status: 502 }
      )
    }

    const text = await upstream.text()
    let result: { ok?: boolean; error?: string }
    try {
      result = JSON.parse(text) as { ok?: boolean; error?: string }
    } catch {
      return NextResponse.json(
        { error: 'Unexpected response from spreadsheet service.' },
        { status: 502 }
      )
    }

    if (!upstream.ok || result.ok === false) {
      return NextResponse.json(
        { error: result.error || 'Failed to save your message.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  }

  try {
    await appendContactRow({ name, email, message })
  } catch (err) {
    const errMessage =
      err instanceof Error ? err.message : 'Failed to save your message.'
    return NextResponse.json({ error: errMessage }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
