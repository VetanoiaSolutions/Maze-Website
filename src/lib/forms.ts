/** Egyptian mobile: 01[0125] + 8 digits, tolerant of spaces, dashes and +20 / Arabic-Indic digits. */
export function normalizePhone(v: string) {
  const western = v.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
  return western.replace(/[\s\-()]/g, '').replace(/^\+?20/, '0')
}
export const isEgyptMobile = (v: string) => /^01[0125]\d{8}$/.test(normalizePhone(v))

/**
 * Placeholder submit. Replace with POST /api/inquiries
 * (stores lead with status=New + emails MGM Sales, US-INQ-03).
 */
export async function submitInquiry(type: 'b2b' | 'quote' | 'contact', payload: Record<string, unknown>) {
  await new Promise((r) => setTimeout(r, 800))
  console.info('[inquiry]', type, payload)
  return { ok: true as const, id: `INQ-${Date.now().toString(36).toUpperCase()}` }
}
