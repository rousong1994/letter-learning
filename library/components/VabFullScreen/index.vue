<script setup>
  import { storeToRefs } from 'pinia'
  import { useSettingsStore } from '@/store/modules/settings'
  import { useFullscreen } from '@vueuse/core'

  const { isFullscreen, toggle } = useFullscreen()

  const settingsStore = useSettingsStore()
  const { theme } = storeToRefs(settingsStore)
</script>

<template>
  <vab-icon
    v-if="theme.showFullScreen"
    :icon="isFullscreen ? 'fullscreen-exit-fill' : 'fullscreen-fill'"
    @click="toggle"
  />
</template>
