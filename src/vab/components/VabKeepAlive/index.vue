<template>
  <div class="vab-keep-alive">
    <router-view
      v-if="isKeepAlive"
      v-slot="{ Component }"
      :key="$route.fullPath"
    >
      <transition mode="out-in" name="fade-transform">
        <keep-alive :include="cachedRoutes" :max="keepAliveMaxNum">
          <component :is="Component" />
        </keep-alive>
      </transition>
    </router-view>
    <router-view
      v-if="!isKeepAlive"
      v-slot="{ Component }"
      :key="$route.fullPath"
    >
      <transition mode="out-in" name="fade-transform">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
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
        menu: 'routes/menu',
        cachedRoutes: 'routes/cachedRoutes',
      }),
      isKeepAlive() {
        return !this.$route.meta.noKeepAlive
      },
    },
  }
</script>

<style lang="scss" scoped>
  .vab-keep-alive {
    background: $base-color-white;

    :deep() {
      > [class*='-container'] {
        min-height: $base-app-main-height;
        padding: $base-padding;
        transition: $base-transition;
      }
    }
  }
</style>
