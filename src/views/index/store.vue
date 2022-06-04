<script lang="ts" setup>
  defineOptions({
    name: 'Store',
  })
  const StoreHeader = defineAsyncComponent(
    () => import('./components/StoreHeader.vue')
  )
  const StoreLeft = defineAsyncComponent(
    () => import('./components/StoreLeft.vue')
  )
  const StoreCard = defineAsyncComponent(
    () => import('./components/StoreCard.vue')
  )
  const StoreList = defineAsyncComponent(
    () => import('./components/StoreList.vue')
  )
</script>

<template>
  <div class="store-container">
    <store-header />
    <el-row :gutter="20">
      <el-col :lg="18" :md="12" :sm="24" :xl="18" :xs="24">
        <store-left />
      </el-col>
      <el-col :lg="6" :md="12" :sm="24" :xl="6" :xs="24">
        <store-card />
        <store-list />
      </el-col>
    </el-row>
  </div>
</template>

<style lang="scss" scoped>
  .store-container {
    padding: 0 !important;
    background: $base-color-background !important;
  }
</style>
