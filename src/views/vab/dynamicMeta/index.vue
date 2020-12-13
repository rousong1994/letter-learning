<template>
  <div class="dynamic-meta-container">
    <h3>动态标题</h3>
    <el-button @click="handleMeta('DynamicMeta', { title: 'vab-demo' })">
      标题变更为 vab-demo
    </el-button>
    <el-button @click="handleMeta('DynamicMeta', { title: '动态Meta' })">
      还原为默认标题
    </el-button>
    <h3>动态徽章</h3>
    <el-button @click="handleBadge('DynamicMeta')">徽章+ 1</el-button>
    <el-button @click="handleMeta('DynamicMeta', { badge: '0' })">
      徽章清零
    </el-button>
    <el-button @click="handleMeta('DynamicMeta', { badge: false })">
      移除徽章
    </el-button>
    <h3>动态图标</h3>
    <el-popover popper-class="icon-selector-popper" trigger="hover" width="292">
      <template #reference>
        <el-button>
          <vab-icon :icon="icon" />
          图标选择器
          <vab-icon icon="arrow-down-s-line" />
        </el-button>
      </template>
      <vab-icon-selector @handle-icon="handleIcon" />
    </el-popover>
  </div>
</template>
<script>
  import { mapActions } from 'vuex'
  import VabIconSelector from '@/components/VabIconSelector'

  export default {
    name: 'DynamicMeta',
    components: { VabIconSelector },
    data() {
      return {
        badge: 0,
        icon: this.$route.meta.icon,
        defaultTitle: this.$route.meta.title,
      }
    },
    methods: {
      ...mapActions({
        changeRouteMeta: 'routes/changeRouteMeta',
        changeTabsMeta: 'tabsBar/changeTabsMeta',
      }),
      handleBadge(name) {
        let badge = this.badge + 1
        this.badge = badge
        this.changeRouteMeta({
          name,
          meta: { badge },
        })
      },
      resetBadge(name, badge) {
        this.badge = 0
        this.changeRouteMeta({
          name,
          meta: { badge },
        })
      },
      handleMeta(name, meta) {
        this.changeRouteMeta({ name, meta })
        this.changeTabsMeta({ name, meta })
      },
      handleIcon(item) {
        this.icon = item
        this.changeRouteMeta({ name: 'DynamicMeta', meta: { icon: item } })
        this.changeTabsMeta({ name: 'DynamicMeta', meta: { icon: item } })
      },
    },
  }
</script>
