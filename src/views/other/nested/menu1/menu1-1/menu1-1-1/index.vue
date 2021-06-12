<template>
  <div class="menu1-1-1-box">
    <el-alert :closable="false" title="多级路由 1-1-1" type="success">
      <div><router-view /></div>
    </el-alert>
  </div>
</template>

<script>
  export default {
    name: 'Menu111',
  }
</script>

<style lang="scss" scoped></style>
