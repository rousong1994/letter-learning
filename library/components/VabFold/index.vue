<script setup>
  const store = useStore()

  const collapse = computed(() => store.getters['settings/collapse'])

  const toggleCollapse = () => store.dispatch('settings/toggleCollapse')
</script>

<template>
  <vab-icon
    class="fold-unfold"
    :icon="collapse ? 'menu-unfold-line' : 'menu-fold-line'"
    @click="toggleCollapse"
  />
</template>

<style lang="scss" scoped>
  .fold-unfold {
    color: var(--el-color-grey);
    cursor: pointer;
  }
</style>
