<template>
  <div>
    <!-- <router-view v-slot="{ Component, route }">-->
    <!-- 需要Query动态路由多级缓存，可添加key相关的代码注释(注意:使用key会导致网页占用随着打开的多级路由数量n方上升，请谨慎使用)-->
    <!-- <component :is="Component" :key="route.fullPath" />-->
    <router-view v-slot="{ Component }">
      <transition mode="out-in" name="fade-transform">
        <keep-alive :include="cachedRoutes" :max="keepAliveMaxNum">
          <component :is="Component" />
        </keep-alive>
      </transition>
    </router-view>
  </div>
</template>

<script>
  import { computed } from 'vue'
  import { useStore } from 'vuex'
  import { keepAliveMaxNum } from '@/config'

  export default {
    name: 'VabRouterView',
    setup() {
      const store = useStore()

      return {
        keepAliveMaxNum,
        cachedRoutes: computed(() => store.getters['routes/cachedRoutes']),
      }
    },
  }
</script>
