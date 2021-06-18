<template>
  <router-view v-slot="{ Component }">
    <transition mode="out-in" name="fade-transform">
      <keep-alive :include="keepAliveNameList" :max="keepAliveMaxNum">
        <component :is="Component" :key="routerKey" />
      </keep-alive>
    </transition>
  </router-view>
</template>

<script>
  import {
    computed,
    getCurrentInstance,
    nextTick,
    onBeforeMount,
    onUnmounted,
    ref,
    watchEffect,
  } from 'vue'
  import { useStore } from 'vuex'
  import { keepAliveMaxNum } from '@/config'
  import { useRoute } from 'vue-router'

  export default {
    name: 'VabRouterView',
    setup() {
      const store = useStore()
      const route = useRoute()

      const visitedRoutes = computed(() => store.getters['tabs/visitedRoutes'])

      const { proxy } = getCurrentInstance()

      let refreshRouteName = null
      const routerKey = ref(null)
      const keepAliveNameList = ref([])

      const updateCacheRoutes = () => {
        keepAliveNameList.value = [
          ...new Set(
            visitedRoutes.value
              .filter(
                (item) =>
                  !item.meta.noKeepAlive && item.name !== refreshRouteName
              )
              .flatMap((item) => item.matched)
          ),
        ]
      }

      // 更新KeepAlive缓存页面
      watchEffect(() => {
        routerKey.value = route.fullPath
        updateCacheRoutes()
      })

      onBeforeMount(() => {
        proxy.$sub('reload-router-view', () => {
          refreshRouteName = route.name
          routerKey.value = null
          updateCacheRoutes()
          nextTick(() => {
            refreshRouteName = ''
            routerKey.value = route.fullPath
          })
        })
      })
      onUnmounted(() => {
        proxy.$unsub('reload-router-view')
      })

      return {
        routerKey,
        keepAliveMaxNum,
        keepAliveNameList,
      }
    },
  }
</script>
