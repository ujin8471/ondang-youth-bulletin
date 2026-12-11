const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabaseConfigured = Boolean(url && key)

export async function fetchSharedRows(table) {
  if (!supabaseConfigured) return null
  const response = await fetch(`${url}/rest/v1/${table}?select=*`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  })
  if (!response.ok) throw new Error(`Supabase 조회 실패: ${response.status}`)
  return response.json()
}

export async function upsertSharedRow(table, row) {
  if (!supabaseConfigured) return null
  const response = await fetch(`${url}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=minimal',
    },
    body: JSON.stringify(row),
  })
  if (!response.ok) throw new Error(`Supabase 저장 실패: ${response.status}`)
  return true
}
