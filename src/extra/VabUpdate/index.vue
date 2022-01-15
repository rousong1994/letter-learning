<template>
  <el-dialog
    v-model="dialogVisible"
    append-to-body
    custom-class="vab-update"
    width="410px"
    @close="close"
  >
    <div class="vab-update-icon">
      <vab-icon icon="upload-cloud-2-fill" />
    </div>
    <vab-icon class="vab-update-cup" icon="cup-line" />
    <h3>版本更新：</h3>
    <p>{{ title }} V{{ version }}</p>
    <p>更新时间：{{ updateTime }}</p>
    <template #footer>
      <el-button v-loading="loading" size="large" type="primary" @click="save">
        {{ button }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script>
  import {
    defineComponent,
    getCurrentInstance,
    onBeforeMount,
    reactive,
    toRefs,
  } from 'vue'
  import { version } from '../../../package.json'
  import { title } from '@/config'

  export default defineComponent({
    name: 'VabUpdate',
    setup() {
      const { proxy } = getCurrentInstance()

      const state = reactive({
        title,
        version,
        updateTime: process.env.VUE_APP_UPDATE_TIME,
        dialogVisible: false,
        loading: false,
        button: '立即升级',
      })

      onBeforeMount(() => {
        proxy.$sub('vab-update', () => {
          state.dialogVisible = true
          setTimeout(() => {
            save()
          }, 3 * 1000)
        })
      })

      const close = () => {
        state.dialogVisible = false
      }

      const save = () => {
        state.button = '正在更新'
        state.loading = true
        proxy.$baseMessage(
          '正在更新，预计10S后更新完成',
          'success',
          'vab-hey-message-success'
        )
        setTimeout(() => {
          state.loading = false
          state.button = '更新完成'
        }, 1000 * 6)

        setTimeout(() => {
          location.reload()
        }, 1000 * 7)
      }

      return {
        ...toRefs(state),
        close,
        save,
      }
    },
  })
</script>

<style lang="scss" scoped>
  .vab-update {
    position: relative;

    &-icon {
      position: absolute;
      top: -50px;
      left: 50%;
      width: 100px;
      height: 100px;
      line-height: 100px;
      text-align: center;
      background: linear-gradient(
        50deg,
        var(--el-color-primary),
        var(--el-color-primary-light-7)
      );
      border-radius: 50%;
      transform: translateX(-50%);

      i {
        font-size: 50px;
        color: #fff;
      }
    }

    &-cup {
      position: absolute;
      right: 20px;
      bottom: 70px;
      font-size: 80px;
      -webkit-text-fill-color: transparent;
      background-image: linear-gradient(
        var(--el-color-primary-light-7),
        var(--el-color-primary-light-9)
      );
      background-clip: text;
    }
  }
</style>

<style lang="scss">
  .vab-update {
    &.el-dialog {
      position: absolute;
      top: 50%;
      left: 50%;
      display: flex;
      flex-direction: column;
      max-width: calc(100% - 30px);
      max-height: calc(100% - 30px);
      margin: 0 !important;
      border-radius: 15px;
      transform: translate(-50%, -50%);

      .el-dialog__body {
        flex: 1 1 auto;
        max-height: 100%;
        margin: 20px 40px 0 40px;
        overflow-x: hidden;
        overflow-y: auto;
      }

      .el-dialog__footer {
        text-align: center !important;

        .el-button {
          width: 200px;
          margin-bottom: 20px;
          background: linear-gradient(
            50deg,
            var(--el-color-primary-light-3),
            var(--el-color-primary)
          );
          border: 0;
          border-radius: 40px;
        }
      }
    }
  }
</style>
