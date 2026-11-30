/**
 * ⚠️ SAMPLE serial registry. In production this is an API call
 * (rate-limited) against the serials imported from Excel in the admin.
 */
export type WarrantyRecord = {
  serial: string
  sku: string
  productSlug: string
  months: number
  activated: string // ISO date
}

const REGISTRY: WarrantyRecord[] = [
  { serial: 'MZ-CA122-000184', sku: 'CA-122', productSlug: 'ca-122-150w-super-fast-charger', months: 12, activated: '2026-08-14' },
  { serial: 'MZ-D30C-004512', sku: 'D30C', productSlug: 'd30c-6a-silicone-gel-cable', months: 12, activated: '2025-06-02' },
  { serial: 'MZ-LA65-000077', sku: 'LA-65', productSlug: 'la-65-gan-laptop-charger', months: 24, activated: '2026-10-01' },
]

export const DEMO_SERIALS = REGISTRY.map((r) => r.serial).concat('MZ-FAKE-123456')

export async function lookupSerial(raw: string): Promise<WarrantyRecord | null> {
  const serial = raw.trim().toUpperCase().replace(/\s+/g, '')
  await new Promise((r) => setTimeout(r, 650)) // simulate network
  return REGISTRY.find((r) => r.serial === serial) ?? null
}

export function expiryOf(rec: WarrantyRecord): Date {
  const d = new Date(rec.activated)
  d.setMonth(d.getMonth() + rec.months)
  return d
}
