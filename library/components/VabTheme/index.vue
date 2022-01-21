<script setup>
  const store = useStore()

  const theme = computed(() => store.getters['settings/theme'])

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
