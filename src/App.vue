<template>
  <RouterView />
</template>

<script setup>
import { onMounted } from 'vue'
import { useThemeStore } from './stores/ui.js'
const themeStore = useThemeStore()
onMounted(() => {
  if (themeStore.isDark) document.documentElement.classList.add('dark')
})
</script>
