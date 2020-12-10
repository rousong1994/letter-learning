<template>
  <div v-if="state.isRouterView" class="app-main-container">
    <div class="app-main-content">
      <router-view v-slot="{ Component, route }">
        <transition mode="out-in" name="fade-transform">
          <keep-alive
            :include="state.cachedRoutes"
            :max="state.keepAliveMaxNum"
          >
            <component
              v-if="state.isKeepAlive"
              :is="Component"
              :key="route.fullPath"
            />
          </keep-alive>
        </transition>
        <transition mode="out-in" name="fade-transform">
          <component
            v-if="!state.isKeepAlive"
            :is="Component"
            :key="route.fullPath"
          />
        </transition>
      </router-view>
    </div>
    <footer class="app-main-footer">
      Copyright
      <vab-icon icon="copyright-line" />
      {{ state.title }} {{ state.fullYear }} by {{ state.copyright }}
    </footer>
  </div>
</template>

<script>
  import { useStore } from 'vuex'
  import { computed, nextTick, getCurrentInstance, reactive } from 'vue'
  import { copyright, keepAliveMaxNum, title } from '@/config'
  import { useRoute } from 'vue-router'

  export default {
    name: 'AppMain',
    setup() {
      const store = useStore()
      const route = useRoute()
      const { ctx } = getCurrentInstance()

      const state = reactive({
        title,
        copyright,
        fullYear: new Date().getFullYear(),
        routerView: true,
        isRouterView: computed(() => {
          return state.routerView
        }),
        isKeepAlive: computed(() => {
          return !route.meta.noKeepAlive
        }),
        cachedRoutes: computed(() => {
          return [
            ...new Set(
              store.getters['tabsBar/visitedRoutes']
                .filter((item) => !item.meta.noKeepAlive)
                .flatMap((item) => item.matched)
            ),
          ]
        }),
        keepAliveMaxNum,
      })

      ctx.$sub('reload-router-view', () => {
        state.routerView = false
        nextTick(() => {
          state.routerView = true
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
    min-height: $base-app-main-height;
    padding: $base-padding;
    overflow: hidden;
    transition: $base-transition;

    .app-main-content {
      background: $base-color-white;

      [class*='-container'] {
        min-height: $base-app-main-height;
        padding: $base-padding;
        transition: $base-transition;
      }
    }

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
