# market-farm — ราคาตลาดผัก ผลไม้

เว็บดูราคาผักและผลไม้ในตลาด ออกแบบให้ชาวบ้านใช้บนมือถือได้ง่าย
มีรายการราคา ป้ายขึ้น/ลงเทียบเมื่อวาน และกราฟราคาย้อนหลัง 7 / 30 วัน
สร้างด้วย Nuxt (โครงสร้างเดิมของโปรเจกต์)

## เริ่มใช้งาน

```bash
npm install
npm run dev      # เปิดที่ http://localhost:3000
npm run build    # สร้างไฟล์สำหรับใช้งานจริง
npm run preview  # ลองดูผล build
```

## โครงสร้าง

```
app/
  app.vue                  โครง NuxtPage
  app.config.ts            เบอร์โทร และแหล่งที่มาของราคา (แก้ที่นี่ที่เดียว)
  assets/css/main.css      สี ขนาดตัวอักษร สไตล์ทั้งหมด
  pages/index.vue          หน้าเดียว: ค้นหา แท็บผัก/ผลไม้ รายการราคา
  components/              AppHeader, CategoryTabs, PriceRow, PriceChart, ...
  composables/             useMarketPrices (ดึงราคา), useThaiToday (วันที่ พ.ศ.)
  utils/price.ts           คำนวณราคาขึ้น/ลง และข้อความป้าย
server/api/prices.get.ts   API ราคา — ตอนนี้เป็นข้อมูลตัวอย่าง
shared/types/market.ts     ชนิดข้อมูลที่ใช้ร่วมกันระหว่างหน้าเว็บกับ API
public/                    favicon.ico, robots.txt
```

## ต่อข้อมูลราคาจริง

ตัวเลขทั้งหมดตอนนี้เป็นข้อมูลตัวอย่าง (หน้าเว็บมีแถบเหลืองบอกไว้)
เปิด `server/api/prices.get.ts` แล้วแทนที่ข้อมูลตัวอย่างด้วยข้อมูลจริงจากแหล่งของคุณ
โดยคืนรูปแบบ `PriceResponse` (ดู `shared/types/market.ts`) และตั้ง `isSample: false`
แถบตัวอย่างจะหายไปเอง

แต่ละรายการต้องมี `history` ราคาย้อนหลัง 30 วัน เรียงจากเก่าไปใหม่ ค่าสุดท้ายคือราคาวันนี้
