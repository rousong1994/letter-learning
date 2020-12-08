<template>
  <div v-if="routerView" class="app-main-container">
    <div class="app-main-wrapper">
      <router-view v-slot="{ Component, route }">
        <transition mode="out-in" name="fade-transform">
          <keep-alive :include="cachedRoutes" :max="keepAliveMaxNum">
            <component
              v-if="isKeepAlive"
              :is="Component"
              :key="route.fullPath"
            />
          </keep-alive>
        </transition>
        <transition mode="out-in" name="fade-transform">
          <component
            v-if="!isKeepAlive"
            :is="Component"
            :key="route.fullPath"
          />
        </transition>
      </router-view>
    </div>
    <footer class="footer-copyright">
      Copyright
      <vab-remix-icon icon="copyright-line" />
      {{ title }} {{ fullYear }} by {{ copyright }}
    </footer>
  </div>
</template>

<script>
  import { mapGetters } from 'vuex'
  import { copyright, keepAliveMaxNum, title } from '@/config'

  export default {
    name: 'AppMain',
    data() {
      return {
        show: false,
        fullYear: new Date().getFullYear(),
        copyright,
        title,
        routerView: true,
        keepAliveMaxNum,
      }
    },
    computed: {
      ...mapGetters({
        visitedRoutes: 'tabsBar/visitedRoutes',
      }),
      isKeepAlive() {
        return !this.$route.meta.noKeepAlive
      },
      cachedRoutes() {
        return [
          ...new Set(
            this.visitedRoutes
              .filter((item) => !item.meta.noKeepAlive)
              .flatMap((item) => item.matched)
          ),
        ]
      },
    },
    created() {
      // 重载所有路由
      // this.$baseEventBus.$on('reload-router-view', () => {
      //   this.routerView = false
      //   this.$nextTick(() => {
      //     this.routerView = true
      //   })
      // })
    },
  }
</script>

<style lang="scss" scoped>
  .app-main-container {
    position: relative;
    width: 100%;
    padding: $base-padding;
    overflow: hidden;
    transition: $base-transition;

    .app-main-wrapper {
      min-height: $base-app-main-height;
      padding: $base-padding;
      background: $base-color-white;

      [class*='-container'] {
        transition: $base-transition;
      }
    }

    .footer-copyright {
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
