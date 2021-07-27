<template>
  <el-config-provider :locale="locale">
    <slot />
  </el-config-provider>
</template>

<script>
  import { defineComponent, ref, toRefs, watch } from 'vue'
  import i18n from '@/i18n'

  export default defineComponent({
    name: 'VabConfigProvider',
    setup() {
      const locale = ref(null)

      const { messages, locale: _locale } = toRefs(i18n.global)

      watch(
        () => _locale.value,
        () => {
          locale.value = messages.value[_locale.value]
        },
        {
          immediate: true,
        }
      )

      return {
        locale,
      }
    },
  })
</script>
