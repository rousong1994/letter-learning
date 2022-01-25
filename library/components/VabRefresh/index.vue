<script setup>
  import { storeToRefs } from 'pinia'
  import { useSettingsStore } from '@/store/modules/settings'

  const settingsStore = useSettingsStore()
  const { theme } = storeToRefs(settingsStore)

  const { proxy } = getCurrentInstance()

  const refreshRoute = () => {
    proxy.$pub('reload-router-view')
  }
</script>

<template>
  <vab-icon
    v-if="theme.showRefresh"
    icon="refresh-line"
    @click="refreshRoute"
  />
</template>
