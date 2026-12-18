<script setup lang="ts">
import type { Category, Range } from '#shared/types/market'

const { data, status } = await useMarketPrices()
const today = useThaiToday()
const { site } = useAppConfig()

const category = ref<Category>('veg')
const query = ref('')
const range = ref<Range>(7)
const openId = ref<string | null>(null)

const items = computed(() => data.value?.items ?? [])
const q = computed(() => query.value.trim())

const visible = computed(() =>
  q.value
    ? items.value.filter((i) => i.name.includes(q.value))
    : items.value.filter((i) => i.category === category.value)
)

// เปิดกราฟของรายการแรกให้เห็นเลยตั้งแต่เข้าหน้า และเมื่อเปลี่ยนหมวด
openId.value = visible.value[0]?.id ?? null
watch(category, () => {
  openId.value = visible.value[0]?.id ?? null
})

const title = computed(() =>
  q.value ? `ผลการค้นหา "${q.value}"` : category.value === 'veg' ? 'ราคาผักวันนี้' : 'ราคาผลไม้วันนี้'
)

/** นับจำนวนรายการที่ขึ้น/ลง/เท่าเดิม เทียบกับเมื่อวาน */
const counts = computed(() => {
  const c = { up: 0, down: 0, same: 0 }
  for (const item of visible.value) {
    const change = dailyChange(item)
    if (change > 0) c.up++
    else if (change < 0) c.down++
    else c.same++
  }
  return c
})

/** ลิงก์โทรออก ใช้เมื่อเบอร์เป็นตัวเลขจริงเท่านั้น */
const telHref = computed(() => {
  const digits = String(site.phone).replace(/[^\d+]/g, '')
  return digits.length >= 6 ? `tel:${digits}` : null
})

function toggle(id: string) {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <div>
    <SampleBanner v-if="data?.isSample" />
    <AppHeader v-model="query" :market="data?.market ?? ''" :today="today" />

    <main class="main col">
      <CategoryTabs v-model="category" :searching="q !== ''" />

      <p v-if="status === 'error'" class="state" role="alert">
        โหลดราคาไม่สำเร็จ ลองรีเฟรชหน้านี้อีกครั้ง
      </p>

      <template v-else>
        <div class="section-head">
          <h2 class="list-title">{{ title }}</h2>
          <p class="list-note">ราคาขายปลีก หน่วยบาทต่อกิโลกรัม</p>
        </div>

        <div v-if="visible.length" class="summary" aria-live="polite">
          <span class="summary__label">เทียบกับเมื่อวาน</span>
          <span class="chip chip--up"><span class="chip__mark" aria-hidden="true">▲</span>ขึ้น {{ counts.up }} อย่าง</span>
          <span class="chip chip--down"><span class="chip__mark" aria-hidden="true">▼</span>ลง {{ counts.down }} อย่าง</span>
          <span class="chip chip--same">เท่าเดิม {{ counts.same }} อย่าง</span>
        </div>

        <ul class="list">
          <li v-for="item in visible" :key="item.id">
            <PriceRow
              v-model:range="range"
              :item="item"
              :open="openId === item.id"
              @toggle="toggle(item.id)"
            />
          </li>
        </ul>

        <div v-if="!visible.length && status !== 'pending'" class="empty">
          <div class="empty__icon" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 20.5 20.5" />
              <path d="M8 10.5h5" />
            </svg>
          </div>
          <p class="empty__title">ไม่พบ "{{ q }}"</p>
          <p class="empty__text">ลองพิมพ์ชื่อสั้นๆ หรือเลือก ผัก / ผลไม้ ด้านบน</p>
        </div>
      </template>

      <section class="contact">
        <div class="contact__icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3 19.2 19.2 0 0 1-5.9-5.9 19.5 19.5 0 0 1-3-8.6A2 2 0 0 1 3.4 2h2.7a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.2 9.8a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
          </svg>
        </div>
        <div class="contact__body">
          <h2 class="contact__title">ไม่เจอของที่อยากรู้ราคา</h2>
          <p class="contact__text">โทรถามได้ที่ <strong class="contact__phone">{{ site.phone }}</strong></p>
        </div>
        <a v-if="telHref" class="contact__call" :href="telHref">โทรเลย</a>
      </section>
    </main>

    <AppFooter :updated-at="data?.updatedAt ?? null" />
  </div>
</template>
