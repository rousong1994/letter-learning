import ElementPlus from 'element-plus'
import 'element-plus/packages/theme-chalk/src/index.scss'
import 'element-plus/packages/theme-chalk/src/display.scss'

export function setup(app) {
  app.use(ElementPlus, {
    size: 'small',
  })
}
