<template>
  <!--常规布局 -->
  <div
    :class="{
      fixed: fixedHeader,
      'no-tabs-bar': !showTabsBar,
    }"
    class="layout-container-common"
  >
    <div :class="fixedHeader ? 'fixed-header' : ''" class="layout-header">
      <top-bar layout="common" />
      <div>
        <side-bar layout="common" />
        <div
          v-show="showTabsBar"
          :class="collapse ? 'is-collapse-main' : ''"
          class="vab-main"
        >
          <tabs-bar layout="common" />
        </div>
      </div>
    </div>
    <div
      :class="collapse ? 'is-collapse-main' : ''"
      class="vab-main main-padding"
    >
      <app-main />
    </div>
  </div>
</template>

<script>
  export default {
    name: 'Common',
    props: {
      collapse: {
        type: Boolean,
        default() {
          return false
        },
      },
      fixedHeader: {
        type: Boolean,
        default() {
          return true
        },
      },
      showTabsBar: {
        type: Boolean,
        default() {
          return true
        },
      },
      device: {
        type: String,
        default() {
          return 'desktop'
        },
      },
    },
  }
</script>

<style lang="scss" scoped>
  .layout-container-common {
    .vab-main {
      .fixed-header {
        left: $base-left-menu-width;
        width: $base-right-content-width;
      }
    }

    :deep() {
      .tabs-content {
        width: calc(100% - 80px) !important;
      }

      .top-bar-container {
        .vab-main {
          width: 100%;
          margin: auto $base-padding;
        }
      }
    }
  }
</style>
