import type { PriceResponse } from '#shared/types/market'

/** ดึงราคาตลาดจาก /api/prices (ตอนนี้เป็นข้อมูลตัวอย่าง) */
export function useMarketPrices() {
  return useFetch<PriceResponse>('/api/prices', { key: 'market-prices' })
}

/** วันที่แบบไทย พ.ศ. เช่น วันศุกร์ที่ 27 พฤศจิกายน 2569 (คงค่าเดียวกันระหว่าง server และ client) */
export function useThaiToday() {
  return useState('thai-today', () =>
    new Intl.DateTimeFormat('th-TH-u-ca-buddhist', {
      dateStyle: 'full',
      timeZone: 'Asia/Bangkok'
    }).format(new Date())
  )
}
