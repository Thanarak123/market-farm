<script setup lang="ts">
import type { Category } from '#shared/types/market'

defineProps<{ searching: boolean }>()
const category = defineModel<Category>({ required: true })
</script>

<template>
  <div class="tabs" role="group" aria-label="เลือกหมวด">
    <button
      class="tab"
      type="button"
      :aria-pressed="!searching && category === 'veg'"
      @click="category = 'veg'"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" />
        <path d="M5 19c3-4 6-7 10-9" />
      </svg>
      ผัก
    </button>
    <button
      class="tab"
      type="button"
      :aria-pressed="!searching && category === 'fruit'"
      @click="category = 'fruit'"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 8c-3-2-7 0-7 5 0 4 3 8 5 8 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8 0-5-4-7-7-5z" />
        <path d="M12 8c0-2 1-3.5 3-4.5" />
      </svg>
      ผลไม้
    </button>
  </div>
</template>
