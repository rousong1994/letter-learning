<template>
  <div class="app-main-container">
    <transition mode="out-in" name="fade-transform">
      <vab-keep-alive />
    </transition>
    <vab-footer />
  </div>
</template>

<script>
  import { mapActions, mapGetters } from 'vuex'

  export default {
    name: 'AppMain',
    data() {
      return {
        refreshRoutePath: '', //被刷新的路由
      }
    },
    computed: {
      ...mapGetters({
        visitedRoutes: 'tabsBar/visitedRoutes',
      }),
    },
    watch: {
      visitedRoutes: {
        handler() {
          this.handleCachedRoutes()
        },
      },
    },
    created() {
      // 重载当前路由
      this.$baseEventBus.$on('reload-router-view', (route) => {
        this.refreshRoutePath = route.path
        this.handleCachedRoutes()

        this.$nextTick(() => {
          this.$router
            .replace({
              path: '/redirect' + route.path,
            })
            .then(() => {
              this.refreshRoutePath = ''
              this.handleCachedRoutes()
            })
        })
      })
    },
    methods: {
      ...mapActions({
        setCachedRoutes: 'routes/setCachedRoutes',
      }),
      handleCachedRoutes() {
        this.setCachedRoutes([
          ...new Set(
            this.visitedRoutes
              .filter(
                (item) =>
                  !item.meta.noKeepAlive && item.path !== this.refreshRoutePath
              )
              .flatMap((item) => item.matched)
          ),
        ])
      },
    },
  }
</script>
