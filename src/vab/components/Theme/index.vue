<template>
  <span v-if="theme.showTheme">
    <vab-icon icon="brush-2-line" @click="handleOpenTheme" />
    <vab-theme-setting />
  </span>
</template>

<script>
  import { computed, getCurrentInstance } from 'vue'
  import { useStore } from 'vuex'
  import { useRoute } from 'vue-router'
  import { translateTitle } from '@/utils/i18n'

  export default {
    name: 'Theme',
    setup() {
      const store = useStore()
      const route = useRoute()
      const { ctx } = getCurrentInstance()

      const handleOpenTheme = () => {
        ctx.$pub('theme')
      }
      const randomTheme = () => {
        ctx.$pub('random-theme')
      }
      const getCode = () => {
        const url =
          'https://github.com/vue-admin-beautiful/vue-admin-beautiful-pro/blob/master/src/views'
        let path = route.path + '/index.vue'
        if (path === '/vab/icon/remixIcon/index.vue') {
          path = '/vab/icon/remixIcon.vue'
        }
        if (path === '/vab/icon/colorfulIcon/index.vue') {
          path = '/vab/icon/colorfulIcon.vue'
        }
        if (path === '/vab/icon/iconSelector/index.vue') {
          path = '/vab/icon/iconSelector.vue'
        }
        if (path === '/vab/table/comprehensiveTable/index.vue') {
          path = '/vab/table/comprehensiveTable.vue'
        }
        if (path === '/vab/table/inlineEditTable/index.vue') {
          path = '/vab/table/inlineEditTable.vue'
        }
        if (path === '/vab/table/customTable/index.vue') {
          path = '/vab/table/customTable.vue'
        }
        if (path === '/vab/drag/dialogDrag/index.vue') {
          path = '/vab/drag/dialogDrag.vue'
        }
        if (path === '/vab/drag/cardDrag/index.vue') {
          path = '/vab/drag/cardDrag.vue'
        }
        if (path === '/vab/form/comprehensiveForm/index.vue') {
          path = '/vab/form/comprehensiveForm.vue'
        }
        if (path === '/vab/form/stepForm/index.vue') {
          path = '/vab/form/stepForm.vue'
        }
        if (path === '/vab/editor/richTextEditor/index.vue') {
          path = '/vab/editor/richTextEditor.vue'
        }
        if (path === '/vab/editor/markdownEditor/index.vue') {
          path = '/vab/editor/markdownEditor.vue'
        }
        if (path === '/vab/menu1/menu1-1/menu1-1-1/menu1-1-1-1/index.vue') {
          path = '/vab/nested/menu1/menu1-1/menu1-1-1/menu1-1-1-1/index.vue'
        }
        if (path === '/vab/excel/exportExcel/index.vue') {
          path = '/vab/excel/exportExcel.vue'
        }
        if (path === '/vab/excel/exportSelectedExcel/index.vue') {
          path = '/vab/excel/exportSelectedExcel.vue'
        }
        if (path === '/vab/excel/exportMergeHeaderExcel/index.vue') {
          path = '/vab/excel/exportMergeHeaderExcel.vue'
        }
        window.open(url + path)
      }
      const removeLocalStorage = () => {
        localStorage.clear()
        location.reload()
      }

      return {
        translateTitle,
        theme: computed(() => store.getters['settings/theme']),
        device: computed(() => store.getters['settings/device']),
        handleOpenTheme,
        randomTheme,
        getCode,
        removeLocalStorage,
      }
    },
  }
</script>
