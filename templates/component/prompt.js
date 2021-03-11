const { notEmpty } = require('../utils.js')

module.exports = {
  description: '创建component',
  prompts: [
    {
      type: 'input',
      name: 'name',
      message: '请输入component名称(可用/分隔),勿与之前重复,然后点击回车',
      validate: notEmpty('name'),
    },
  ],
  actions: () => {
    const name = '{{ properCase name }}'
    return [
      {
        type: 'add',
        path: `src/components/${name}/index.vue`,
        templateFile: './templates/component/index.hbs',
        data: {
          name,
        },
      },
    ]
  },
}
