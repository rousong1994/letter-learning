const data = {
  description:
    '最近更新：0、全面拥抱vue3.0 composition api语法。1、重构动态路由格式。 2、全面升级多功能自定义表格。3、分栏布局支持小箭头风格样式。4、添加定时refresh token机制。建党百年惊喜福利，买一得二，<a href="http://vue-admin-beautiful.com/authorization/" target="_blank">点我购买</a>',
}

module.exports = [
  {
    url: '/description/getList',
    type: 'get',
    response: () => {
      return {
        code: 200,
        msg: 'success',
        data,
      }
    },
  },
]
