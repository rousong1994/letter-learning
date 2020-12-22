<template>
  <div class="test2-container">
    <h3>取值方式：this.query</h3>
    <el-alert
      :closable="false"
      :title="JSON.stringify(route)"
      show-icon
      type="success"
    />
  </div>
</template>

<script>
  export default {
    name: 'Test2',
    data() {
      return {
        route: {},
      }
    },
    watch: {
      $route: {
        handler(route) {
          this.route = {
            path: route.path,
            fullPath: route.fullPath,
            params: route.params,
            query: route.query,
            name: route.name,
            meta: route.meta,
          }
        },
        immediate: true,
      },
    },
  }
</script>
