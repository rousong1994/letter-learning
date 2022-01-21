<script setup>
  const store = useStore()

  const theme = computed(() => store.getters['settings/theme'])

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
