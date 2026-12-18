import type { PriceItem } from '#shared/types/market'

/** ราคาวันนี้ลบราคาเมื่อวาน (บวก = ขึ้น, ลบ = ลง) */
export function dailyChange(item: PriceItem): number {
  const h = item.history
  if (h.length < 2) return 0
  return (h[h.length - 1] ?? 0) - (h[h.length - 2] ?? 0)
}

export type Tone = 'up' | 'down' | 'same'

/** ข้อความป้ายขึ้น/ลง ใช้คำกำกับเสมอ ไม่พึ่งสีอย่างเดียว */
export function changeLabel(change: number): { tone: Tone; text: string } {
  if (change > 0) return { tone: 'up', text: `▲ ขึ้น ${change} บาท` }
  if (change < 0) return { tone: 'down', text: `▼ ลง ${Math.abs(change)} บาท` }
  return { tone: 'same', text: 'เท่าเมื่อวาน' }
}

export function whenLabel(index: number, length: number): string {
  const daysAgo = length - 1 - index
  return daysAgo === 0 ? 'วันนี้' : `${daysAgo} วันก่อน`
}
