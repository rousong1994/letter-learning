import { loadingText, messageDuration } from '@/config'
import {
  ElLoading,
  ElMessage,
  ElMessageBox,
  ElNotification,
} from 'element-plus'
import store from '@/store'
import { getToken } from '@/utils/token'
import _ from 'lodash'
import mitt from 'mitt'

export function setup(app) {
  const _emitter = mitt()

  const token = store.getters['user/token']

  /**
   * @description 全局token
   */
  app.config.globalProperties.$baseToken = () => {
    return token || getToken()
  }

  /**
   * @description 全局加载层
   * @param {*} index
   * @param {*} text
   */
  app.config.globalProperties.$baseLoading = (index, text) => {
    let loading
    if (!index) {
      loading = ElLoading.service({
        lock: true,
        text: text || loadingText,
        background: 'hsla(0,0%,100%,.8)',
      })
    } else {
      loading = ElLoading.service({
        lock: true,
        text: text || loadingText,
        spinner: 'vab-loading-type' + index,
        background: 'hsla(0,0%,100%,.8)',
      })
    }
    return loading
  }

  /**
   * @description 全局多彩加载层
   * @param {*} index
   * @param {*} text
   */
  app.config.globalProperties.$baseColorfullLoading = (index, text) => {
    let loading
    if (!index) {
      loading = ElLoading.service({
        lock: true,
        text: text || loadingText,
        spinner: 'dots-loader',
        background: 'hsla(0,0%,100%,.8)',
      })
    } else {
      switch (index) {
        case 1:
          index = 'dots'
          break
        case 2:
          index = 'gauge'
          break
        case 3:
          index = 'inner-circles'
          break
        case 4:
          index = 'plus'
          break
      }
      loading = ElLoading.service({
        lock: true,
        text: text || loadingText,
        spinner: index + '-loader',
        background: 'hsla(0,0%,100%,.8)',
      })
    }
    return loading
  }

  /**
   * @description 全局Message
   * @param {*} message
   * @param {*} type
   * @param {*} dangerouslyUseHTMLString
   * @param {*} customClass
   */
  app.config.globalProperties.$baseMessage = (
    message,
    type,
    dangerouslyUseHTMLString,
    customClass
  ) => {
    ElMessage({
      showClose: true,
      message: message,
      type: type,
      dangerouslyUseHTMLString,
      duration: messageDuration,
      customClass,
    })
  }

  /**
   * @description 全局Alert
   * @author chuzhixin 1204505056@qq.com
   * @param {*} content
   * @param {*} title
   * @param {function} callback
   */
  app.config.globalProperties.$baseAlert = (content, title, callback) => {
    ElMessageBox.alert(content, title || '温馨提示', {
      confirmButtonText: '确定',
      dangerouslyUseHTMLString: true,
      lockScroll: false,
      callback: () => {
        if (callback) {
          callback()
        }
      },
    }).then(() => {})
  }

  /**
   * @description 全局Confirm
   * @param {*} content
   * @param {*} title
   * @param {*} callback1
   * @param {*} callback2
   * @param {*} confirmButtonText
   * @param {*} cancelButtonText
   */
  app.config.globalProperties.$baseConfirm = (
    content,
    title,
    callback1,
    callback2,
    confirmButtonText,
    cancelButtonText
  ) => {
    ElMessageBox.confirm(content, title || '温馨提示', {
      confirmButtonText: confirmButtonText || '确定',
      cancelButtonText: cancelButtonText || '取消',
      closeOnClickModal: false,
      type: 'warning',
      lockScroll: false,
    })
      .then(() => {
        if (callback1) {
          callback1()
        }
      })
      .catch(() => {
        if (callback2) {
          callback2()
        }
      })
  }

  /**
   * @description 全局Notification
   * @param {*} message
   * @param {*} title
   * @param {*} type
   * @param {*} position
   */
  app.config.globalProperties.$baseNotify = (
    message,
    title,
    type,
    position
  ) => {
    ElNotification({
      title: title,
      message: message,
      position: position || 'top-right',
      type: type || 'success',
      duration: messageDuration,
    })
  }

  /**
   * @description 表格高度
   * @param {*} formType
   */
  app.config.globalProperties.$baseTableHeight = (formType) => {
    let height = window.innerHeight
    let paddingHeight = 313
    const formHeight = 50

    if ('number' == typeof formType) {
      height = height - paddingHeight - formHeight * formType
    } else {
      height = height - paddingHeight
    }
    return height
  }

  // 全局发布（在Vue全局方法中自定义$pub发布方法）
  // 这里做了$pub方法能够携带多个参数的处理，方便我们再业务中触发事件时带多个参数
  app.config.globalProperties.$pub = (...args) => {
    _emitter.emit(_.head(args), args.slice(1))
  }

  // 全局订阅（在Vue全局方法中自定义$sub订阅方法）
  app.config.globalProperties.$sub = function () {
    Reflect.apply(_emitter.on, _emitter, _.toArray(arguments))
  }

  // 取消订阅
  app.config.globalProperties.$unsub = function () {
    Reflect.apply(_emitter.off, _emitter, _.toArray(arguments))
  }
}
