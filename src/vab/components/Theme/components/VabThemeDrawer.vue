<template>
  <el-drawer
    :title="translateTitle('主题配置')"
    v-model:visible="drawerVisible"
    custom-class="vab-drawer"
    direction="rtl"
    size="280px"
  >
    <el-scrollbar class="theme-scrollbar">
      <div class="el-drawer__body">
        <el-form ref="form" :model="theme" label-position="left">
          <el-divider content-position="left">
            <vab-remix-icon icon="settings-3-line" />
            {{ translateTitle('常用设置') }}
          </el-divider>
          <el-form-item>
            <template #label>
              <label class="el-form-item__label">
                {{ translateTitle('布局') }}
                <el-tooltip
                  :content="
                    translateTitle(
                      '布局配置仅在电脑视窗下生效，手机视窗时将默认锁定为纵向布局'
                    )
                  "
                  effect="dark"
                  placement="top"
                >
                  <vab-remix-icon icon="question-line" />
                </el-tooltip>
              </label>
            </template>
            <el-select v-model="theme.layout" :disabled="device === 'mobile'">
              <el-option
                key="gallery"
                :label="translateTitle('画廊')"
                value="gallery"
              />
              <el-option
                key="comprehensive"
                :label="translateTitle('综合')"
                value="comprehensive"
              />
              <el-option
                key="vertical"
                :label="translateTitle('纵向')"
                value="vertical"
              />
              <el-option
                key="horizontal"
                :label="translateTitle('横向')"
                value="horizontal"
              />
              <el-option
                key="common"
                :label="translateTitle('常规')"
                value="common"
              />
            </el-select>
            <!--  <el-radio-group v-model="theme.layout">
              <el-radio-button label="gallery">
                {{ translateTitle('画廊') }}
              </el-radio-button>
              <el-radio-button label="comprehensive">
                {{ translateTitle('综合') }}
              </el-radio-button>
              <el-radio-button label="vertical">
                {{ translateTitle('纵向') }}
              </el-radio-button>
              <el-radio-button label="horizontal">
                {{ translateTitle('横向') }}
              </el-radio-button>
              <el-radio-button label="common">
                {{ translateTitle('常规') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item :label="translateTitle('主题')">
            <el-select v-model="theme.themeName" @change="setTheme">
              <el-option
                key="default"
                :label="translateTitle('默认')"
                value="default"
              />
              <el-option
                key="ocean"
                :label="translateTitle('海洋之心')"
                value="ocean"
              />
              <el-option
                key="green"
                :label="translateTitle('绿荫草场')"
                value="green"
              />
              <el-option
                key="white"
                :label="translateTitle('碰触纯白')"
                value="white"
              />
            </el-select>
            <!-- <el-radio-group v-model="theme.themeName" @change="setTheme">
              <el-radio-button label="default">
                {{ translateTitle('默认') }}
              </el-radio-button>
              <el-radio-button label="ocean">
                {{ translateTitle('海洋之心') }}
              </el-radio-button>
              <el-radio-button label="green">
                {{ translateTitle('绿荫草场') }}
              </el-radio-button>
              <el-radio-button label="white">
                {{ translateTitle('碰触纯白') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item :label="translateTitle('标签')">
            <el-switch v-model="theme.showTabsBar" />
            <!-- <el-radio-group v-model="theme.showTabsBar">
              <el-radio-button :label="true">
                {{ translateTitle('开启') }}
              </el-radio-button>
              <el-radio-button :label="false">
                {{ translateTitle('关闭') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item>
            <template #label>
              <label class="el-form-item__label">
                {{ translateTitle('标签图标') }}
                <el-tooltip
                  :content="translateTitle('标签开启时生效')"
                  effect="dark"
                  placement="top"
                >
                  <vab-remix-icon icon="question-line" />
                </el-tooltip>
              </label>
            </template>
            <el-switch
              v-model="theme.showTabsBarRemixIcon"
              :disabled="!theme.showTabsBar"
            />
            <!-- <el-radio-group
              v-model="theme.showTabsBarRemixIcon"
              :disabled="!theme.showTabsBar"
            >
              <el-radio-button :label="true">
                {{ translateTitle('开启') }}
              </el-radio-button>
              <el-radio-button :label="false">
                {{ translateTitle('关闭') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item>
            <template #label>
              <label class="el-form-item__label">
                {{ translateTitle('标签风格') }}
                <el-tooltip
                  :content="translateTitle('标签开启时生效')"
                  effect="dark"
                  placement="top"
                >
                  <vab-remix-icon icon="question-line" />
                </el-tooltip>
              </label>
            </template>
            <el-select
              v-model="theme.tabsBarStyle"
              :disabled="!theme.showTabsBar"
            >
              <el-option
                key="card"
                :label="translateTitle('卡片')"
                value="card"
              />
              <el-option
                key="smart"
                :label="translateTitle('灵动')"
                value="smart"
              />
              <el-option
                key="smooth"
                :label="translateTitle('圆滑')"
                value="smooth"
              />
            </el-select>
            <!-- <el-radio-group
              v-model="theme.tabsBarStyle"
              :disabled="!theme.showTabsBar"
            >
              <el-radio-button label="card">
                {{ translateTitle('卡片') }}
              </el-radio-button>
              <el-radio-button label="smart">
                {{ translateTitle('灵动') }}
              </el-radio-button>
              <el-radio-button label="smooth">
                {{ translateTitle('圆滑') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item>
            <template #label>
              <label class="el-form-item__label">
                {{ translateTitle('画廊风格') }}
                <el-tooltip
                  :content="translateTitle('画廊布局时生效')"
                  effect="dark"
                  placement="top"
                >
                  <vab-remix-icon icon="question-line" />
                </el-tooltip>
              </label>
            </template>
            <el-select
              v-model="theme.galleryStyle"
              :disabled="theme.layout !== 'gallery'"
            >
              <el-option
                key="vertical"
                :label="translateTitle('纵向')"
                value="vertical"
              />
              <el-option
                key="horizontal"
                :label="translateTitle('横向')"
                value="horizontal"
              />
            </el-select>
            <!-- <el-radio-group
              v-model="theme.galleryStyle"
              :disabled="theme.layout !== 'gallery'"
            >
              <el-radio-button label="vertical">
                {{ translateTitle('纵向') }}
              </el-radio-button>
              <el-radio-button label="horizontal">
                {{ translateTitle('横向') }}
              </el-radio-button>
            </el-radio-group>-->
          </el-form-item>
          <el-divider content-position="left" style="margint-top: 20px">
            <vab-remix-icon icon="settings-3-line" />
            {{ translateTitle('其它设置') }}
          </el-divider>
          <el-form-item :label="translateTitle('头部固定')">
            <el-switch
              v-model="theme.fixedHeader"
              :disabled="theme.layout === 'common'"
            />
            <!-- <el-radio-group
              v-model="theme.fixedHeader"
              :disabled="theme.layout === 'common'"
            >
              <el-radio-button :label="true">
                {{ translateTitle('固定') }}
              </el-radio-button>
              <el-radio-button :label="false">
                {{ translateTitle('不固定') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item :label="translateTitle('国际化')">
            <el-switch v-model="theme.showLanguage" />
            <!-- <el-radio-group v-model="theme.showLanguage">
              <el-radio-button :label="true">
                {{ translateTitle('开启') }}
              </el-radio-button>
              <el-radio-button :label="false">
                {{ translateTitle('关闭') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item :label="translateTitle('进度条')">
            <el-switch v-model="theme.showProgressBar" />
            <!-- <el-radio-group v-model="theme.showProgressBar">
              <el-radio-button :label="true">
                {{ translateTitle('开启') }}
              </el-radio-button>
              <el-radio-button :label="false">
                {{ translateTitle('关闭') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item :label="translateTitle('刷新')">
            <el-switch v-model="theme.showRefresh" />
            <!-- <el-radio-group v-model="theme.showRefresh">
              <el-radio-button :label="true">
                {{ translateTitle('开启') }}
              </el-radio-button>
              <el-radio-button :label="false">
                {{ translateTitle('关闭') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item :label="translateTitle('搜索')">
            <el-switch v-model="theme.showSearch" />
            <!-- <el-radio-group v-model="theme.showSearch">
              <el-radio-button :label="true">
                {{ translateTitle('开启') }}
              </el-radio-button>
              <el-radio-button :label="false">
                {{ translateTitle('关闭') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item :label="translateTitle('通知')">
            <el-switch v-model="theme.showNotice" />
            <!-- <el-radio-group v-model="theme.showNotice">
              <el-radio-button :label="true">
                {{ translateTitle('开启') }}
              </el-radio-button>
              <el-radio-button :label="false">
                {{ translateTitle('关闭') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
          <el-form-item :label="translateTitle('全屏')">
            <el-switch v-model="theme.showFullScreen" />
            <!-- <el-radio-group v-model="theme.showFullScreen">
              <el-radio-button :label="true">
                {{ translateTitle('开启') }}
              </el-radio-button>
              <el-radio-button :label="false">
                {{ translateTitle('关闭') }}
              </el-radio-button>
            </el-radio-group> -->
          </el-form-item>
        </el-form>
      </div>
    </el-scrollbar>
    <div class="el-drawer__footer">
      <el-button type="primary" @click="handleSaveTheme">
        {{ translateTitle('保存') }}
      </el-button>
      <el-button @click="setDefaultTheme">
        {{ translateTitle('恢复默认') }}
      </el-button>
    </div>
  </el-drawer>
</template>

<script>
  import { translateTitle } from '@/utils/i18n'
  import { mapActions, mapGetters } from 'vuex'
  import { shuffle } from '@/utils/array'

  export default {
    name: 'VabThemeDrawer',
    data() {
      return {
        drawerVisible: false,
      }
    },
    computed: {
      ...mapGetters({
        theme: 'settings/theme',
        device: 'settings/device',
      }),
    },
    created() {
      this.$baseEventBus.$on('theme', () => {
        this.handleOpenTheme()
      })
      this.$baseEventBus.$on('random-theme', () => {
        this.randomTheme()
      })
      this.setTheme()
    },
    methods: {
      translateTitle,
      ...mapActions({
        saveTheme: 'settings/saveTheme',
        resetTheme: 'settings/resetTheme',
      }),
      handleOpenTheme() {
        this.drawerVisible = true
      },
      async setDefaultTheme() {
        await this.resetTheme()
        this.drawerVisible = false
      },
      async handleSaveTheme() {
        await this.saveTheme()
        this.drawerVisible = false
      },
      async randomTheme() {
        await this.resetTheme()
        const themeNameArray = ['default', 'ocean', 'green', 'white']
        this.theme.themeName = shuffle(themeNameArray)[0]
        const galleryStyleArray = ['vertical', 'horizontal']
        this.theme.galleryStyle = shuffle(galleryStyleArray)[0]
        const tabsBarStyleArray = ['card', 'smart', 'smooth']
        this.theme.tabsBarStyle = shuffle(tabsBarStyleArray)[0]
        // const showTabsBarRemixIconArray = [true, false]
        // this.theme.showTabsBarRemixIcon = shuffle(showTabsBarRemixIconArray)[0]
        if (this.device === 'desktop') {
          const layoutArray = [
            'horizontal',
            'vertical',
            'gallery',
            'comprehensive',
            'common',
          ]
          this.theme.layout = shuffle(layoutArray)[0]
        } else this.theme.layout = 'vertical'
        await this.setTheme()
        await this.saveTheme()
      },
      setTheme() {
        document.getElementsByTagName(
          'body'
        )[0].className = `vab-theme-${this.theme.themeName}`
      },
    },
  }
</script>

<style lang="scss" scoped>
  .theme-scrollbar {
    height: calc(100vh - 118px) !important;
    overflow: hidden;
  }
</style>
<style lang="scss">
  .el-drawer__wrapper {
    outline: none !important;

    * {
      outline: none !important;
    }

    .vab-drawer {
      .el-drawer__header {
        margin-bottom: $base-padding;
      }

      .el-drawer__body {
        padding: 0 $base-padding/2 $base-padding/2 $base-padding/2;

        .el-divider--horizontal {
          margin: 28px 0 28px 0;
        }

        .el-form-item {
          display: flex;
          align-items: center;

          .el-form-item__label {
            flex: 1 1;
          }

          .el-form-item__content {
            flex: 0 0 auto;
          }
        }

        .el-form-item--small.el-form-item {
          .el-input__inner {
            width: 115px;
          }
        }
      }

      .el-drawer__footer {
        padding: $base-padding/2;
        border-top: 1px solid $base-border-color;
      }
    }
  }
</style>
