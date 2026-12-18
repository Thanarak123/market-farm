import { defineEventHandler } from 'nuxt/server'
import type { Category, PriceItem, PriceResponse } from '#shared/types/market'

/**
 * ข้อมูลตัวอย่างสำหรับออกแบบหน้าเว็บ
 * เมื่อมีแหล่งราคาจริง ให้แทนที่ฟังก์ชันนี้ด้วยการดึงข้อมูลจากฐานข้อมูลหรือ API ของคุณ
 * โดยคงรูปแบบ PriceResponse ไว้ หน้าเว็บจะใช้ได้ทันที
 */
const SAMPLE: Array<{ id: string; name: string; category: Category; price: number }> = [
  { id: 'phak-bung', name: 'ผักบุ้ง', category: 'veg', price: 25 },
  { id: 'kalam-plee', name: 'กะหล่ำปลี', category: 'veg', price: 20 },
  { id: 'makhuea-pro', name: 'มะเขือเปราะ', category: 'veg', price: 35 },
  { id: 'phrik-khi-nu', name: 'พริกขี้หนู', category: 'veg', price: 160 },
  { id: 'thua-fak-yao', name: 'ถั่วฝักยาว', category: 'veg', price: 40 },
  { id: 'taeng-kwa', name: 'แตงกวา', category: 'veg', price: 22 },
  { id: 'kha-na', name: 'คะน้า', category: 'veg', price: 45 },
  { id: 'makhuea-thet', name: 'มะเขือเทศ', category: 'veg', price: 38 },
  { id: 'kluai-nam-wa', name: 'กล้วยน้ำว้า', category: 'fruit', price: 30 },
  { id: 'som-khiao-wan', name: 'ส้มเขียวหวาน', category: 'fruit', price: 55 },
  { id: 'mamuang-nam-dok-mai', name: 'มะม่วงน้ำดอกไม้', category: 'fruit', price: 70 },
  { id: 'taeng-mo', name: 'แตงโม', category: 'fruit', price: 18 },
  { id: 'mala-ko-suk', name: 'มะละกอสุก', category: 'fruit', price: 25 },
  { id: 'farang', name: 'ฝรั่ง', category: 'fruit', price: 35 }
]

const DAYS = 30

/** สร้างราคาย้อนหลังแบบคงที่ (ไม่สุ่ม) โดยให้วันนี้เท่ากับราคาปัจจุบันเสมอ */
function sampleHistory(price: number, seed: number): number[] {
  const offset = (i: number) =>
    Math.round(price * 0.14 * (Math.sin(i * 0.8 + seed) + 0.5 * Math.sin(i * 0.31 + seed * 2.1)))
  const today = offset(DAYS - 1)
  return Array.from({ length: DAYS }, (_, i) => Math.max(1, price + offset(i) - today))
}

export default defineEventHandler((): PriceResponse => {
  const items: PriceItem[] = SAMPLE.map((x, i) => ({
    ...x,
    history: sampleHistory(x.price, i + 1)
  }))

  return {
    market: 'ตลาดสดตัวอย่าง',
    updatedAt: null,
    isSample: true,
    items
  }
})
