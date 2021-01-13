<template>
  <div class="vab-app-main">
    <section>
      <vab-keep-alive />
    </section>
    <vab-footer />
  </div>
</template>

<script>
  import { computed, watchEffect } from 'vue'
  import { useStore } from 'vuex'

  export default {
    name: 'VabAppMain',
    setup() {
      const store = useStore()
      const extra = computed(() => store.getters['routes/extra'])
      const visitedRoutes = computed(() => store.getters['tabs/visitedRoutes'])
      const setCachedRoutes = (cachedRoutes) =>
        store.dispatch('routes/setCachedRoutes', cachedRoutes)

      // 更新KeepAlive缓存页面
      watchEffect(() => {
        setCachedRoutes([
          ...new Set(
            visitedRoutes.value
              .filter(
                (item) =>
                  !item.meta.noKeepAlive &&
                  item.path !== extra.value.refreshRoutePath
              )
              .flatMap((item) => item.matched)
          ),
        ])
      })
    },
  }
</script>
