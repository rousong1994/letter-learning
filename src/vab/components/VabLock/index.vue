<template>
  <vab-icon icon="lock-line" @click="handleLock" />

  <transition mode="out-in" name="fade-transform">
    <div v-if="lock" class="vab-scren-lock">
      <div class="vab-scren-lock-content">
        <div class="vab-scren-lock-content-title">
          <vab-icon :icon="lockIcon ? 'lock-line' : 'lock-unlock-line'" />
          屏幕已锁定
        </div>
        <div class="vab-scren-lock-content-form">
          <el-form ref="formRef" :model="form" :rules="rules" @submit.prevent>
            <el-form-item label="" :label-width="0" prop="password">
              <el-input
                v-model="form.password"
                v-focus
                autocomplete="off"
                placeholder="请输出密码123456"
                type="password"
              >
                <template #suffix>
                  <el-button
                    native-type="submit"
                    type="primary"
                    @click="handleUnLock"
                  >
                    <vab-icon
                      :icon="lockIcon ? 'lock-line' : 'lock-unlock-line'"
                    />
                    解锁
                  </el-button>
                </template>
              </el-input>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
  import { computed, defineComponent, reactive, toRefs } from 'vue'
  import { useStore } from 'vuex'

  export default defineComponent({
    name: 'VabLock',
    directives: {
      focus: {
        mounted(el) {
          el.querySelector('input').focus()
        },
      },
    },
    setup() {
      const store = useStore()
      const validatePass = (rule, value, callback) => {
        if (value === '' || value !== '123456') {
          callback(new Error('请输入正确的密码'))
        } else {
          callback()
        }
      }
      const state = reactive({
        formRef: '',
        form: {
          password: '123456',
        },
        rules: {
          password: [{ validator: validatePass, trigger: 'blur' }],
        },
        lockIcon: true,
      })
      const handleUnLock = () => {
        state['formRef'].validate(async (valid) => {
          if (valid) {
            state.lockIcon = false
            setTimeout(() => {
              store.dispatch('settings/unLock')
              state.lockIcon = true
            }, 500)
          }
        })
      }

      return {
        ...toRefs(state),
        lock: computed(() => store.getters['settings/lock']),
        handleLock: () => store.dispatch('settings/lock'),
        handleUnLock,
      }
    },
  })
</script>

<style lang="scss" scoped>
  .vab-scren-lock {
    background-color: rgba(255, 255, 255, 0.5);
    backdrop-filter: blur(10px);
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: $base-z-index;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: $base-transition;
    font-weight: bold;
    flex-wrap: wrap;

    &-content {
      &-title {
        text-align: center;
        line-height: 40px;
        .ri-lock-line,
        .ri-lock-unlock-line {
          font-size: 40px;
          display: block;
          margin: auto !important;
          transition: $base-transition;
        }
      }

      &-form {
        :deep() {
          .el-input__inner {
            height: 40px;
            line-height: 40px;
            width: 280px;
          }
          .el-input__suffix {
            right: 0;
          }
        }
      }
    }
  }
</style>
