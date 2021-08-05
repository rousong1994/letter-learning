import i18n from '@/i18n'
import ElementPlus from 'element-plus'
import 'element-plus/lib/theme-chalk/index.css'
import variables from '@/vab/styles/variables/variables.scss'

export function setup(app) {
  app.use(ElementPlus, {
    size: 'small',
    i18n: i18n.global.t,
  })
}

// 同步变更element-plus css3 var主题修改方案，工作量巨大，敬请期待
const style = `
--el-border-radius-base: ${variables['vab-border-radius']};
--el-font-size-base: ${variables['vab-font-size-default']};
`
document.querySelector(':root').setAttribute('style', style)
