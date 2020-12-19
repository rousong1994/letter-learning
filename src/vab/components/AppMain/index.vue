<template>
  <div class="app-main-container">
    <vab-keep-alive />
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
        menu: 'routes/menu',
        visitedRoutes: 'tabsBar/visitedRoutes',
      }),
    },
    watch: {
      $route: {
        handler() {
          this.$nextTick(() => {
            this.setCachedRoutes([
              ...new Set(
                this.visitedRoutes
                  .filter(
                    (item) =>
                      !item.meta.noKeepAlive &&
                      item.path !== this.menu.refreshRoutePath
                  )
                  .flatMap((item) => item.matched)
              ),
            ])
          })
        },
        immediate: true,
      },
    },
    created() {
      // 重载当前路由
      this.$baseEventBus.$on('reload-router-view', (route) => {
        this.menu.refreshRoutePath = route.path
        this.$nextTick(() => {
          this.$router
            .replace({
              path: '/redirect' + route.path,
            })
            .then(() => {
              this.menu.refreshRoutePath = ''
            })
        })
      })
    },
    methods: {
      ...mapActions({
        setCachedRoutes: 'routes/setCachedRoutes',
      }),
    },
  }
</script>
