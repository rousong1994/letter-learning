<template>
  <router-view v-slot="{ Component }">
    <keep-alive :include="cachedRoutes" :max="keepAliveMaxNum">
      <component :is="Component" />
    </keep-alive>
  </router-view>
</template>

<script>
  import { mapGetters } from 'vuex'
  import { keepAliveMaxNum } from '@/config'

  export default {
    name: 'VabKeepAlive',
    data() {
      return {
        keepAliveMaxNum,
      }
    },
    computed: {
      ...mapGetters({
        cachedRoutes: 'routes/cachedRoutes',
      }),
    },
  }
</script>
