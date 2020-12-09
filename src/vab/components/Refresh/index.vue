<template>
  <vab-remix-icon
    v-if="theme.showRefresh"
    icon="refresh-line"
    @click="refreshRoute"
  />
</template>
<script>
  import { computed, getCurrentInstance } from 'vue'
  import { useStore } from 'vuex'

  export default {
    name: 'Refresh',
    setup() {
      const store = useStore()
      const { ctx } = getCurrentInstance()

      const refreshRoute = () => {
        ctx.$pub('reload-router-view')
      }

      return {
        theme: computed(() => store.getters['settings/theme']),
        refreshRoute,
      }
    },
  }
</script>
