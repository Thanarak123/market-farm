<script setup lang="ts">
import type { PriceItem, Range } from '#shared/types/market'

const props = defineProps<{
  item: PriceItem
  open: boolean
}>()
const range = defineModel<Range>('range', { required: true })
const emit = defineEmits<{ toggle: [] }>()

const badge = computed(() => changeLabel(dailyChange(props.item)))
const panelId = computed(() => `chart-${props.item.id}`)
const series = computed(() => props.item.history.slice(-range.value))
</script>

<template>
  <article class="row" :class="[`row--${badge.tone}`, { 'row--open': open }]">
    <button
      class="row__head"
      type="button"
      :aria-expanded="open"
      :aria-controls="panelId"
      @click="emit('toggle')"
    >
      <span class="row__top">
        <span class="row__name">{{ item.name }}</span>
        <span class="row__price">{{ item.price }}<span class="row__baht"> บาท</span></span>
      </span>
      <span class="row__bottom">
        <span class="badge" :class="`badge--${badge.tone}`">{{ badge.text }}</span>
        <span class="row__hint">
          {{ open ? 'ซ่อนกราฟ' : 'ดูกราฟราคา' }}
          <span class="row__chev" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 22 22">
              <path d="M5 8l6 6 6-6" />
            </svg>
          </span>
        </span>
      </span>
    </button>

    <div v-if="open" :id="panelId" class="row__panel">
      <p class="panel__title">ราคา{{ item.name }}ย้อนหลัง</p>
      <div class="range" role="group" aria-label="เลือกช่วงเวลา">
        <button
          class="range__btn"
          type="button"
          :aria-pressed="range === 7"
          @click="range = 7"
        >
          7 วันที่ผ่านมา
        </button>
        <button
          class="range__btn"
          type="button"
          :aria-pressed="range === 30"
          @click="range = 30"
        >
          30 วันที่ผ่านมา
        </button>
      </div>
      <PriceChart :key="range" :name="item.name" :series="series" />
    </div>
  </article>
</template>
