<template>
  <div class="share-container"></div>
</template>

<script>
  import { defineComponent, reactive, toRefs } from 'vue'

  export default defineComponent({
    name: 'Share',
    setup() {
      const state = reactive({})

      return {
        ...toRefs(state),
      }
    },
  })
</script>
