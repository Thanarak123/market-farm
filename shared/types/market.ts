export type Category = 'veg' | 'fruit'

/** ช่วงย้อนหลังที่กราฟแสดงได้ (จำนวนวัน) */
export type Range = 7 | 30

export interface PriceItem {
  id: string
  name: string
  category: Category
  /** ราคาวันนี้ หน่วยบาทต่อกิโลกรัม */
  price: number
  /** ราคาย้อนหลัง 30 วัน เรียงจากเก่าไปใหม่ ค่าสุดท้ายคือวันนี้ */
  history: number[]
}

export interface PriceResponse {
  market: string
  /** เวลาอัปเดตล่าสุด (ISO) หรือ null ถ้าเป็นข้อมูลตัวอย่าง */
  updatedAt: string | null
  /** true = ตัวเลขยังเป็นข้อมูลตัวอย่าง ไม่ใช่ราคาจริง */
  isSample: boolean
  items: PriceItem[]
}
