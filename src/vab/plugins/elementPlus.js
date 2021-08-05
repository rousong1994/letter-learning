import i18n from '@/i18n'
import ElementPlus from 'element-plus'
import 'element-plus/lib/theme-chalk/index.css'

export function setup(app) {
  app.use(ElementPlus, {
    size: 'small',
    i18n: i18n.global.t,
  })
}
