<template>
  <div class="app-main-container">
    <vab-keep-alive />
    <footer class="app-main-footer">
      Copyright
      <vab-icon icon="copyright-line" />
      {{ state.title }} {{ state.fullYear }} by {{ state.copyright }}
    </footer>
  </div>
</template>

<script>
  import { useStore } from 'vuex'
  import { watch, computed, nextTick, getCurrentInstance, reactive } from 'vue'
  import { copyright, keepAliveMaxNum, title } from '@/config'
  import { useRoute, useRouter } from 'vue-router'

  export default {
    name: 'AppMain',
    setup() {
      const store = useStore()
      const route = useRoute()
      const router = useRouter()
      const { ctx } = getCurrentInstance()
      const menu = computed(() => store.getters['routes/menu'])
      const visitedRoutes = computed(
        () => store.getters['tabsBar/visitedRoutes']
      )
      const setCachedRoutes = () => store.dispatch('routes/setCachedRoutes')

      watch(
        () => route,
        () => {
          setCachedRoutes([
            ...new Set(
              visitedRoutes.value
                .filter(
                  (item) =>
                    !item.meta.noKeepAlive &&
                    item.path !== this.menu.refreshRoutePath
                )
                .flatMap((item) => item.matched)
            ),
          ])
        }
      )

      const state = reactive({
        title,
        copyright,
        fullYear: new Date().getFullYear(),
        refreshRoutePath: '',
        keepAliveMaxNum,
      })

      ctx.$sub('reload-router-view', (path) => {
        menu.value.refreshRoutePath = path
        nextTick(() => {
          router
            .replace({
              path: '/redirect' + path,
            })
            .then(() => {
              menu.value.refreshRoutePath = ''
            })
        })
      })

      return {
        theme: computed(() => store.getters['settings/theme']),
        state,
      }
    },
  }
</script>

<style lang="scss" scoped>
  .app-main-container {
    width: 100%;
    padding: $base-padding;
    overflow: hidden;
    transition: $base-transition;

    .app-main-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 55px;
      padding: 0 $base-padding 0 $base-padding;
      color: rgba(0, 0, 0, 0.45);
      background: $base-color-white;
      border-top: 1px dashed $base-border-color;

      i {
        margin: 0 5px;
      }
    }
  }
</style>
