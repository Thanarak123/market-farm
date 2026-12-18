<script setup lang="ts">
import { useId } from 'vue'

const props = defineProps<{
  name: string
  /** ราคาที่จะแสดง เรียงจากเก่าไปใหม่ ค่าสุดท้ายคือวันนี้ */
  series: number[]
}>()

const W = 340
const H = 170
const PAD_X = 12
const PAD_Y = 16
const gradId = `chart-fill-${useId()}`

const chart = computed(() => {
  const s = props.series
  const last = s.length - 1
  const today = s[last] ?? 0
  const min = Math.min(...s)
  const max = Math.max(...s)
  const span = Math.max(max - min, 1)

  const pts = s.map((v, i) => {
    const x = PAD_X + ((W - PAD_X * 2) * i) / Math.max(last, 1)
    const y = PAD_Y + (H - PAD_Y * 2) * (1 - (v - min) / span)
    return [x, y] as const
  })

  const line = 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')
  const area = `${line} L${W - PAD_X} ${H - PAD_Y} L${PAD_X} ${H - PAD_Y} Z`
  const end = pts[last] ?? [PAD_X, PAD_Y]
  const diff = today - (s[0] ?? today)
  const days = s.length
  const tone = diff > 0 ? 'up' : diff < 0 ? 'down' : 'same'

  const trend =
    diff === 0
      ? `เทียบกับ ${days} วันก่อน ราคาเท่าเดิม`
      : `เทียบกับ ${days} วันก่อน ราคา${diff > 0 ? 'ขึ้น' : 'ลง'} ${Math.abs(diff)} บาท`

  return {
    line,
    area,
    tone,
    trend,
    cx: end[0].toFixed(1),
    cy: end[1].toFixed(1),
    min,
    max,
    today,
    minWhen: whenLabel(s.lastIndexOf(min), s.length),
    maxWhen: whenLabel(s.lastIndexOf(max), s.length),
    startLabel: `${days} วันก่อน`,
    alt: `กราฟราคา${props.name} ${days} วันที่ผ่านมา วันนี้ ${today} บาท ต่ำสุด ${min} สูงสุด ${max}`
  }
})

const trendMark = computed(() =>
  chart.value.tone === 'up' ? '▲' : chart.value.tone === 'down' ? '▼' : '•'
)
</script>

<template>
  <div class="chart">
    <svg
      class="chart__svg"
      :viewBox="`0 0 ${W} ${H}`"
      role="img"
      :aria-label="chart.alt"
    >
      <defs>
        <linearGradient :id="gradId" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0.01" />
        </linearGradient>
      </defs>

      <g class="chart__grid">
        <line :x1="PAD_X" :x2="W - PAD_X" :y1="PAD_Y" :y2="PAD_Y" />
        <line :x1="PAD_X" :x2="W - PAD_X" y1="85" y2="85" />
        <line :x1="PAD_X" :x2="W - PAD_X" :y1="H - PAD_Y" :y2="H - PAD_Y" />
      </g>

      <path class="chart__area" :d="chart.area" :fill="`url(#${gradId})`" />
      <path class="chart__line" :d="chart.line" pathLength="1" />

      <circle class="chart__halo" :cx="chart.cx" :cy="chart.cy" r="12" />
      <circle class="chart__dot" :cx="chart.cx" :cy="chart.cy" r="6.5" />
    </svg>

    <div class="chart__axis" aria-hidden="true">
      <span>{{ chart.startLabel }}</span>
      <span>วันนี้</span>
    </div>

    <div class="chart__stats">
      <div class="stat">
        <div class="stat__label">ถูกสุด</div>
        <div class="stat__value">{{ chart.min }}</div>
        <div class="stat__sub">{{ chart.minWhen }}</div>
      </div>
      <div class="stat">
        <div class="stat__label">แพงสุด</div>
        <div class="stat__value">{{ chart.max }}</div>
        <div class="stat__sub">{{ chart.maxWhen }}</div>
      </div>
      <div class="stat stat--today">
        <div class="stat__label">วันนี้</div>
        <div class="stat__value">{{ chart.today }}</div>
        <div class="stat__sub">บาท</div>
      </div>
    </div>

    <p class="chart__trend" :class="`chart__trend--${chart.tone}`">
      <span class="chart__trend-mark" aria-hidden="true">{{ trendMark }}</span>
      {{ chart.trend }}
    </p>
  </div>
</template>
