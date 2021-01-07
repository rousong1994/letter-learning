<template>
  <div id="admin-plus">
    <router-view />
    <!-- 不需要侧边按钮，可删除 -->
    <vab-theme-setting />
  </div>
</template>

<script>
  export default {
    name: 'App',
  }
</script>
