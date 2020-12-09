<template>
  <div class="index-container">
    {{ step }}
    <el-button @click="onStep">增加</el-button>
  </div>
</template>

<script>
  import { ref } from 'vue'

  export default {
    name: 'Index',
    setup() {
      let step = ref(0)
      const onStep = () => {
        step.value += 1
      }
      return {
        step,
        onStep,
      }
    },
  }
</script>

<style lang="scss" scoped></style>
