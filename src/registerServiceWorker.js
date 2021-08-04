/* eslint-disable no-console */
import { gp } from '@vab'
import { register } from 'register-service-worker'

if (process.env.NODE_ENV === 'production') {
  register(`${process.env.BASE_URL}service-worker.js`, {
    ready() {
      console.log(
        'App is being served from cache by a service worker.\n' +
          'For more details, visit https://goo.gl/AFskqB'
      )
    },
    registered() {
      console.log('Service worker has been registered.')
    },
    cached() {
      console.log('Content has been cached for offline use.')
    },
    updatefound() {
      console.log('New content is downloading.')
      gp.$baseNotify(
        '检测到项目更新，正在下载中请稍后...',
        '温馨提示',
        'success',
        'bottom-right'
      )
    },
    updated() {
      console.log('New content is available; please refresh.')
      gp.$baseNotify(
        '检测到项目更新完成，10S后刷新项目',
        '温馨提示',
        'success',
        'bottom-right'
      )
      setTimeout(() => {
        window.location.reload()
      }, 10000)
    },
    offline() {
      console.log(
        'No internet connection found. App is running in offline mode.'
      )
    },
    error(error) {
      console.error('Error during service worker registration:', error)
    },
  })
}
