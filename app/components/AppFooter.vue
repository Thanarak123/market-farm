<script setup lang="ts">
const props = defineProps<{ updatedAt: string | null }>()
const { site } = useAppConfig()

/** แสดงเวลาอัปเดตเป็นวันที่แบบไทย ถ้าเป็น ISO ที่ถูกต้อง */
const updatedLabel = computed(() => {
  if (!props.updatedAt) return '[วันและเวลา]'
  const date = new Date(props.updatedAt)
  if (Number.isNaN(date.getTime())) return props.updatedAt
  return new Intl.DateTimeFormat('th-TH-u-ca-buddhist', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Asia/Bangkok'
  }).format(date)
})
</script>

<template>
  <footer class="foot">
    <div class="col">
      <p>ที่มาของราคา: <span>{{ site.source }}</span></p>
      <p>อัปเดตล่าสุด: <span>{{ updatedLabel }}</span></p>
    </div>
  </footer>
</template>
