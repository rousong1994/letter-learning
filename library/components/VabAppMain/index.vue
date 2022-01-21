<script setup>
  import { handleActivePath } from '@/utils/routes'

  const store = useStore()
  const route = useRoute()

  const tab = computed(() => store.getters['routes/tab'])
  const activeMenu = computed(() => store.getters['routes/activeMenu'])

  watch(
    route,
    () => {
      if (tab.value.data !== route.matched[0].name)
        tab.value.data = route.matched[0].name
      activeMenu.value.data = handleActivePath(route)
    },
    { immediate: true }
  )
</script>

<template>
  <div class="vab-app-main">
    <section>
      <VabRouterView />
    </section>
    <vab-footer />
  </div>
</template>
