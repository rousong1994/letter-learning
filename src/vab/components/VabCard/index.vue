<template>
  <el-card :body-style="bodyStyle" class="vab-card" :shadow="shadow">
    <template #header v-if="$slots.header || header">
      <slot name="header">{{ header }}</slot>
    </template>
    <el-skeleton
      v-if="skeleton"
      animated
      :loading="skeletonShow"
      :rows="skeletonRows"
    >
      <template #default>
        <slot />
      </template>
    </el-skeleton>
    <slot v-else />
  </el-card>
</template>

<script>
  import { reactive, toRefs } from 'vue'

  export default {
    name: 'VabCard',
    props: {
      header: {
        type: String,
        default: '',
      },
      bodyStyle: {
        type: [String, Object, Array],
        default: '',
      },
      shadow: {
        type: String,
        default: '',
      },
      skeleton: {
        type: Boolean,
        default: false,
      },
      skeletonRows: {
        type: Number,
        default: 4, //显示的数量会比传入的数量多 1
      },
    },
    setup() {
      const state = reactive({
        skeletonShow: true,
      })

      setTimeout(() => {
        state.skeletonShow = false
      }, 500)

      return {
        ...toRefs(state),
      }
    },
  }
</script>
