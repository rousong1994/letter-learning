<template>
  <vab-icon
    v-if="theme.showRefresh"
    icon="refresh-line"
    @click="refreshRoute"
  />
</template>

<script>
  import { computed, nextTick, watch } from 'vue'
  import { useStore } from 'vuex'
  import { useRoute, useRouter } from 'vue-router'

  export default {
    name: 'VabRefresh',
    setup() {
      const store = useStore()
      const route = useRoute()
      const router = useRouter()
      const theme = computed(() => store.getters['settings/theme'])
      const visitedRoutes = computed(() => store.getters['tabs/visitedRoutes'])
      const setCachedRoutes = (cachedRoutes) =>
        store.dispatch('routes/setCachedRoutes', cachedRoutes)

      let thirdRouteName = ''

      const handleCachedRoutes = () => {
        setCachedRoutes([
          ...new Set(
            visitedRoutes.value
              .filter(
                (item) => !item.meta.noKeepAlive && item.path !== thirdRouteName
              )
              .flatMap((item) => item.matched)
          ),
        ])
      }

      const refreshRoute = () => {
        const currentRoute = route.fullPath
        thirdRouteName = route.path
        const secondRouteName =
          route.matched[
            route.matched.length >= 2 ? route.matched.length - 2 : 0
          ].name
        const secondRoute = visitedRoutes.value.find((item) => {
          return (
            item.name !== route.name &&
            item.matched[
              item.matched.length >= 2 ? item.matched.length - 2 : 0
            ] === secondRouteName
          )
        })
        handleCachedRoutes()
        nextTick(() => {
          router
            .replace(secondRoute ? secondRoute : { path: '/redirect' })
            .then(() => {
              thirdRouteName = ''
              router.replace(currentRoute)
            })
        })
      }

      watch(
        visitedRoutes.value,
        () => {
          handleCachedRoutes()
        },
        { immediate: true }
      )

      return {
        theme,
        refreshRoute,
        visitedRoutes,
      }
    },
  }
</script>
