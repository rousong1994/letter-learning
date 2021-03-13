import ElementPlus from 'element-plus'
import '@/vab/styles/variables/element-variables.scss'
import 'element-plus/lib/theme-chalk/display.css'
import i18n from '@/i18n'

export function setup(app) {
  app.use(ElementPlus, {
    i18n: i18n.global.t,
    size: 'small',
  })
}
