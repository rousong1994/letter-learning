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
  @mixin container-common {
    background: #20222a !important;
  }

  .layout-header {
    box-shadow: $base-box-shadow;
  }

  .layout-container-common {
    position: relative;

    :deep() {
      .el-menu {
        @include container-common;

        .el-submenu__title {
          @include container-common;
        }

        .el-menu-item {
          @include container-common;
        }
      }

      .side-bar-container {
        @include container-common;
      }

      .tabs-content {
        width: calc(100% - 80px) !important;
      }
    }

    &.fixed {
      padding-top: calc(
        #{$base-top-bar-height} + #{$base-tabs-bar-height}
      ) !important;
    }

    &.fixed.no-tabs-bar {
      padding-top: $base-top-bar-height !important;
    }

    :deep() {
      .nav-bar-container {
        .fold-unfold {
          display: none;
        }
      }
    }
  }

  .layout-container-common {
    :deep() {
      .top-bar-container {
        .vab-main {
          width: 100%;
          margin: auto $base-padding;
        }
      }
    }
  }

  .layout-container-common {
    position: relative;

    &.fixed {
      padding-top: calc(#{$base-nav-bar-height} + #{$base-tabs-bar-height});
    }

    &.fixed.no-tabs-bar {
      padding-top: $base-nav-bar-height;
    }

    :deep() {
      .fixed-header {
        left: $base-left-menu-width;
        width: $base-right-content-width;
      }

      .app-main-container {
        border-radius: $base-border-radius;
      }
    }
  }
</style>
