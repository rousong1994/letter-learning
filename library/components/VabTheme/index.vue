<script setup>
  import { storeToRefs } from 'pinia'
  import { useSettingsStore } from '@/store/modules/settings'

  const settingsStore = useSettingsStore()
  const { theme } = storeToRefs(settingsStore)

  const { proxy } = getCurrentInstance()

  const handleOpenTheme = () => {
    proxy.$pub('theme')
  }
</script>

<template>
  <span v-if="theme.showTheme">
    <vab-icon icon="brush-2-line" @click="handleOpenTheme" />
  </span>
</template>
