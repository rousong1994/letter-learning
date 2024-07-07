const List = [
  {
    email: '@email',
    image: '//i.gtimg.cn/club/item/face/img/8/15918_100.gif',
    notice:
      'github开源地址：<a target="_blank" href="//github.com/zxwk1998/vue-admin-better">点我</a>',
  },
  {
    email: '@email',
    image: '//i.gtimg.cn/club/item/face/img/0/15640_100.gif',
    notice:
      'Admin Pro：<a target="_blank" href="//vue-admin-beautiful.com/admin-pro">点我</a>',
  },
  {
    email: '@email',
    image: '//i.gtimg.cn/club/item/face/img/9/15919_100.gif',
    notice:
      'Admin Plus：<a target="_blank" href="//vue-admin-beautiful.com/admin-plus">点我</a>',
  },
]

module.exports = [
  {
    url: '/notice/getList',
    type: 'get',
    response: () => {
      return {
        code: 200,
        msg: 'success',
        data: { list: List, total: List.length },
      }
    },
  },
]
