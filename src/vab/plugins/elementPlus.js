import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

export function setup(app) {
  app.use(ElementPlus, {
    size: 'small',
  })
}
