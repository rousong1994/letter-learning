<script setup>
  import { useSettingsStore } from '@/store/modules/settings'

  const $sub = inject('$sub')

  const settingsStore = useSettingsStore()
  const { theme } = storeToRefs(settingsStore)

  const handleOpenTheme = () => {
    $sub('theme')
  }
</script>

<template>
  <span v-if="theme.showTheme">
    <vab-icon icon="brush-2-line" @click="handleOpenTheme" />
  </span>
</template>
