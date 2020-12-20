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
        secendRoutePath: '',
        thirdRoutePath: '',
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
      // 重载二级路由，注意此操作会刷新二级下的所有路由数据，vue3.0后将可能得到解决
      this.$baseEventBus.$on('reload-router-view', (route) => {
        this.secendRoutePath = route.matched[1].path
        this.thirdRoutePath = route.path
        this.handleCachedRoutes()

        this.$nextTick(() => {
          this.$router
            .replace({
              path: '/redirect' + route.path,
            })
            .then(() => {
              this.secendRoutePath = ''
              this.thirdRoutePath = ''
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
                  !item.meta.noKeepAlive &&
                  item.path !== this.secendRoutePath &&
                  item.path !== this.thirdRoutePath
              )
              .flatMap((item) => item.matched)
          ),
        ])
      },
    },
  }
</script>
