const { notEmpty } = require('../utils.js')
module.exports = {
  description: '创建view',
  prompts: [
    {
      type: 'input',
      name: 'name',
      message: '请输入view名称(可用/分隔),勿与之前重复,然后点击回车',
      validate: notEmpty('name'),
    },
  ],
  actions: () => {
    const name = '{{name}}'
    return [
      {
        type: 'add',
        path: `src/views/${name}/index.vue`,
        templateFile: './templates/view/index.hbs',
        data: {
          name,
        },
      },
    ]
  },
}
