<template>
  <vab-icon
    v-if="theme.showRefresh"
    icon="refresh-line"
    @click="refreshRoute"
  />
</template>
<script>
  import { computed, getCurrentInstance } from 'vue'
  import { useStore } from 'vuex'
  import { useRoute } from 'vue-router'

  export default {
    name: 'Refresh',
    setup() {
      const store = useStore()
      const route = useRoute()
      const { ctx } = getCurrentInstance()

      const refreshRoute = () => {
        ctx.$pub('reload-router-view', route.path)
      }

      return {
        theme: computed(() => store.getters['settings/theme']),
        refreshRoute,
      }
    },
  }
</script>
