import { google } from 'googleapis'

/**
 * Appends one row using a service account. The spreadsheet must be shared with
 * the service account email (Editor). Requires Sheets API enabled in GCP.
 */
export async function appendContactRow(input: {
  name: string
  email: string
  message: string
}): Promise<void> {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID
  if (!raw || !spreadsheetId) {
    throw new Error('Missing GOOGLE_SERVICE_ACCOUNT_JSON or GOOGLE_SHEETS_ID')
  }

  let credentials: Record<string, unknown>
  try {
    credentials = JSON.parse(raw) as Record<string, unknown>
  } catch {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON must be valid single-line JSON')
  }

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })

  const sheets = google.sheets({ version: 'v4', auth })
  const tab = process.env.GOOGLE_SHEETS_TAB || 'Sheet1'
  const range = `${tab}!A:D`

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range,
    valueInputOption: 'USER_ENTERED',
    insertDataOption: 'INSERT_ROWS',
    requestBody: {
      values: [
        [new Date().toISOString(), input.name, input.email, input.message],
      ],
    },
  })
}
