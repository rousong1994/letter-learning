<template>
  <div class="callback-container" />
</template>

<script>
  import { callback } from '@/utils/social'
  import { getCurrentInstance, onBeforeUnmount } from 'vue'

  export default {
    name: 'Callback',
    setup() {
      const { proxy } = getCurrentInstance()

      const loading = proxy.$baseLoading()
      callback()
      window.open(' ', '_self')
      window.close()

      onBeforeUnmount(() => {
        loading.close()
      })
    },
  }
</script>
