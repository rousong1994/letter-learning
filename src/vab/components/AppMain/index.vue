<template>
  <div class="app-main-container">
    <el-alert
      :closable="false"
      title="此版本基于vue3.0 + element-plus开发，部分组件暂不支持vue3.0，不代表最终效果仅用于演示，已全款购买pro的用户可在vue 3.0 + element-plus正式版发布后第一时间免费升级"
      type="error"
    />
    <vab-keep-alive />
    <vab-footer />
  </div>
</template>

<script>
  export default {
    name: 'AppMain',
  }
</script>
