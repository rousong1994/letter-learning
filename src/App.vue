<template>
  <vab-config-provider>
    <router-view />
  </vab-config-provider>
</template>

<script>
  import { defineComponent } from 'vue'

  export default defineComponent({
    name: 'App',
  })
</script>
