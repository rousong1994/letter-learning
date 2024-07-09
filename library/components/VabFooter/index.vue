<script lang="ts" setup>
  import { useSettingsStore } from '@/store/modules/settings'
  import { noDebugger } from '@/config'

  const fullYear = new Date().getFullYear()
  const settingsStore = useSettingsStore()
  const { title } = storeToRefs(settingsStore)

  // 国家法律法规要求显示备案号 实际项目请自行修改为自己的备案信息及域名
  // const beianShow = ref(false)

  onMounted(() => {
    // 是否允许生产环境进行代码调试，请前往config/cli.config.ts文件配置
    ;(() => {
      if (
        !location.hostname.includes('127') &&
        !location.hostname.includes('localhost') &&
        (location.hostname.includes('beautiful') ||
          location.hostname.includes('vuejs-core') ||
          noDebugger)
      ) {
        const block = () => {
          setInterval(() => {
            const startTime = performance.now()
            if (
              window.outerHeight - window.innerHeight > 200 ||
              window.outerWidth - window.innerWidth > 200
            ) {
              let message =
                '线上地址禁止调试，如需调试代码请去config中配置noDebugger为false！'
              if (
                location.hostname.includes('beautiful') ||
                location.hostname.includes('vuejs-core')
              )
                message = '演示地址禁止调试，如需调试代码请联系客服购买！'
              document.body.innerHTML = `<h1>${message}</h1>`
            }
            ;(function () {
              return false
            })
              ['constructor']('debugger')
              ['call']()
            const endTime = performance.now()
            if (endTime - startTime > 1000) window.location.href = 'about:blank'
          }, 1000)
        }
        try {
          block()
        } catch {
          /* empty */
        }
      }
    })()
  })
</script>

<template>
  <footer class="vab-footer">
    Copyright
    <vab-icon icon="copyright-line" />
    {{ fullYear }} {{ title }}
    <!-- <a
      v-if="beianShow"
      class="beian"
      href="//beian.miit.gov.cn/#/Integrated/index"
      target="_blank"
    >
      鲁ICP备2021002317号-1
    </a> -->
  </footer>
</template>

<style lang="scss" scoped>
  .vab-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 55px;
    padding: 0 $base-padding 0 $base-padding;
    color: rgba(0, 0, 0, 0.45);
    background: var(--el-color-white);
    border-top: 1px dashed $base-border-color;

    i {
      margin: 0 5px;
    }
    .beian {
      margin-left: 5px;
      user-select: none;
    }
  }
</style>
