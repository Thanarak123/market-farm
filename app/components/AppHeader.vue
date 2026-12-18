<script setup lang="ts">
defineProps<{ market: string; today: string }>()
const query = defineModel<string>({ default: '' })
</script>

<template>
  <header class="hdr">
    <div class="col">
      <div class="hdr__top">
        <span class="hdr__logo" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 10h16l-1.4 8.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 10z" />
            <path d="M8 10c0-3 1.8-5.5 4-6.5 2.2 1 4 3.5 4 6.5" />
            <path d="M9.4 14v2.3M14.6 14v2.3" />
          </svg>
        </span>
        <div class="hdr__titles">
          <h1 class="hdr__title">ราคาตลาดวันนี้</h1>
          <p class="hdr__date">
            <svg width="16" height="16" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
              <path d="M3.5 10h17M8 3v4M16 3v4" />
            </svg>
            <span>{{ today }}</span>
          </p>
        </div>
      </div>

      <p class="hdr__market">
        <svg width="18" height="18" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 21s6.5-5.4 6.5-11a6.5 6.5 0 1 0-13 0c0 5.6 6.5 11 6.5 11z" />
          <circle cx="12" cy="10" r="2.4" />
        </svg>
        <span>ตลาด: {{ market }}</span>
      </p>

      <label class="hdr__label" for="q">หาราคาของที่อยากรู้</label>
      <div class="search">
        <svg class="search__icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5 20.5 20.5" />
        </svg>
        <input
          id="q"
          v-model="query"
          class="search__input"
          type="search"
          inputmode="search"
          enterkeyhint="search"
          autocomplete="off"
          placeholder="พิมพ์ชื่อ เช่น มะนาว"
        >
        <button
          v-if="query"
          class="search__clear"
          type="button"
          aria-label="ล้างคำค้นหา"
          @click="query = ''"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <p class="hdr__hint">พิมพ์แล้วรายการด้านล่างจะเปลี่ยนให้ทันที</p>
    </div>
  </header>
</template>
