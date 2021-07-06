const data = {
  description:
    '最近更新：1、全面拥抱vue3.0 composition api语法。2、累计完成6种布局切换（分栏布局、综合布局、纵向布局、横向布局、常规布局、浮动布局）。3、分栏布局支持小箭头风格样式。建党百年惊喜福利，买一得二，<a href="http://vue-admin-beautiful.com/authorization/" target="_blank">点我购买</a>',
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
