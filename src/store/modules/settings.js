/**
 * @description 所有全局配置的状态管理，如无必要请勿修改
 */
import { isJson } from '@/utils/validate'
import {
  i18n,
  logo as _logo,
  title as _title,
  layout,
  themeName,
  background,
  columnStyle,
  fixedHeader,
  showProgressBar,
  showTabs,
  tabsBarStyle,
  showTabsIcon,
  showLanguage,
  showRefresh,
  showSearch,
  showTheme,
  showNotice,
  showFullScreen,
  showThemeSetting,
  foldSidebar,
  showPageTransition,
  showLock,
} from '@/config'

const defaultTheme = {
  layout,
  themeName,
  background,
  columnStyle,
  fixedHeader,
  showProgressBar,
  showTabs,
  tabsBarStyle,
  showTabsIcon,
  showLanguage,
  showRefresh,
  showSearch,
  showTheme,
  showNotice,
  showFullScreen,
  showThemeSetting,
  foldSidebar,
  showPageTransition,
  showLock,
}
const getLocalStorage = (key) => {
  const value = localStorage.getItem(key)
  if (isJson(value)) {
    return JSON.parse(value)
  } else {
    return { [key]: undefined }
  }
}

const { theme = false } = getLocalStorage('theme')
const { collapse = foldSidebar } = getLocalStorage('collapse')
const { language = i18n } = getLocalStorage('language')
const { lock = false } = getLocalStorage('lock')
const { logo = _logo } = getLocalStorage('logo')
const { title = _title } = getLocalStorage('title')

const state = () => ({
  theme: theme || { ...defaultTheme },
  device: 'desktop',
  collapse,
  language,
  lock,
  logo,
  title,
})
const getters = {
  theme: (state) => state.theme,
  device: (state) => state.device,
  collapse: (state) => state.collapse,
  language: (state) => state.language,
  lock: (state) => state.lock,
  logo: (state) => state.logo,
  title: (state) => state.title,
}
const mutations = {
  updateState(state, obj) {
    Object.keys(obj).forEach((key) => {
      state[key] = obj[key]
      localStorage.setItem(key, `{"${key}":${obj[key]}}`)
    })
  },
  saveTheme(state) {
    localStorage.setItem('theme', JSON.stringify(state.theme))
  },
  resetTheme(state) {
    state.theme = { ...defaultTheme }
    localStorage.removeItem('theme')
  },
  updateTheme(state) {
    const index = state.theme.themeName.indexOf('-')
    const themeName = state.theme.themeName.substring(0, index) || 'blue'
    const variables = require(`@vab/styles/variables/vab-${themeName}-variables.scss`)
    Object.keys(variables).forEach((key) => {
      if (key.startsWith('vab-')) {
        useCssVar(key.replace('vab-', '--el-'), ref(null)).value =
          variables[key]
      }
    })

    const menuBackground =
      state.theme.themeName.split('-')[1] || state.theme.themeName
    document.getElementsByTagName(
      'body'
    )[0].className = `vab-theme-${menuBackground}`

    if (state.theme.background !== 'none') {
      document
        .getElementsByTagName('body')[0]
        .classList.add(state.theme.background)
    }
  },
  toggleCollapse(state) {
    state.collapse = !state.collapse
    localStorage.setItem('collapse', `{"${collapse}":${state.collapse}}`)
  },
}
const actions = {
  saveTheme({ commit }) {
    commit('saveTheme')
  },
  resetTheme({ commit }) {
    commit('resetTheme')
    commit('updateTheme')
  },
  updateTheme({ commit }) {
    commit('updateTheme')
  },
  toggleDevice({ commit }, device) {
    commit('updateState', { device })
  },
  openSideBar({ commit }) {
    commit('updateState', { collapse: false })
  },
  foldSideBar({ commit }) {
    commit('updateState', { collapse: true })
  },
  toggleCollapse({ commit }) {
    commit('toggleCollapse')
  },
  changeLanguage: ({ commit }, language) => {
    commit('updateState', { language })
  },
  lock({ commit }) {
    commit('updateState', { lock: true })
  },
  unLock({ commit }) {
    commit('updateState', { lock: false })
  },
  changeLogo: ({ commit }, logo) => {
    commit('updateState', { logo })
  },
  changeTitle: ({ commit }, title) => {
    commit('updateState', { title })
  },
}
export default { state, getters, mutations, actions }
