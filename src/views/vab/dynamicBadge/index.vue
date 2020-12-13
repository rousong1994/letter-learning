<template>
  <div class="dynamic-badge-container">
    <el-button @click="handleBadge('DynamicBadge')">徽章+ 1</el-button>
    <el-button @click="resetBadge('DynamicBadge', '0')">徽章清零</el-button>
    <el-button @click="resetBadge('DynamicBadge', false)">移除徽章</el-button>
  </div>
</template>
<script>
  import { init } from 'echarts/lib/echarts'
  import { mapActions } from 'vuex'

  export default {
    name: 'DynamicBadge',
    data() {
      return {
        badge: 0,
      }
    },
    methods: {
      ...mapActions({
        changeRouteBadge: 'routes/changeRouteBadge',
      }),
      handleBadge(name) {
        let badge = this.badge + 1
        this.badge = badge
        this.changeRouteBadge({
          name,
          badge,
        })
      },
      resetBadge(name, badge) {
        this.badge = 0
        this.changeRouteBadge({
          name,
          badge,
        })
      },
    },
  }
</script>
