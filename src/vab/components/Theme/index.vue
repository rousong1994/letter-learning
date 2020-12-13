<template>
  <span v-if="theme.showTheme">
    <vab-icon icon="brush-2-line" @click="handleOpenTheme" />
    <vab-theme-setting />
  </span>
</template>

<script>
  import { computed, getCurrentInstance } from 'vue'
  import { useStore } from 'vuex'
  import { translateTitle } from '@/utils/i18n'

  export default {
    name: 'Theme',
    setup() {
      const store = useStore()
      const { ctx } = getCurrentInstance()

      const handleOpenTheme = () => {
        ctx.$pub('theme')
      }

      return {
        translateTitle,
        theme: computed(() => store.getters['settings/theme']),
        handleOpenTheme,
      }
    },
  }
</script>
