/**
 * @author chuzhixin 1204505056@qq.com
 * @description 导入所有 vuex 模块，自动加入namespaced:true，用于解决vuex命名冲突，请勿修改。
 */
import { createStore } from 'vuex'

const files = require.context('./modules', false, /\.js$/)
const modules = {}
files.keys().forEach((key) => {
  const module = files(key).default
  module['namespaced'] = true
  modules[key.replace(/(\.\/|\.js)/g, '')] = module
})
const store = createStore({ modules })

export function setupStore(app) {
  app.use(store)
}

export default store
