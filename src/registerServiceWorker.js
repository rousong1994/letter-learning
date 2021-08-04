/* eslint-disable no-console */
import { getCurrentInstance } from 'vue'
import { register } from 'register-service-worker'

if (process.env.NODE_ENV === 'production') {
  const { proxy } = getCurrentInstance()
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
      proxy.$baseNotify('检测到项目更新，正在下载中请稍后...')
    },
    updated() {
      console.log('New content is available; please refresh.')
      proxy.$baseNotify('检测到项目更新完成，6S后刷新项目')
      setTimeout(() => {
        window.location.reload()
      }, 6000)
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
