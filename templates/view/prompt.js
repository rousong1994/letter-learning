const { notEmpty } = require('../utils.js')
let {
  templateFolder,
} = require(`${process.cwd()}/src/config/setting.config.js`)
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
    let fileName = name
    if (name.includes('/')) fileName = name.split('/')[-1]
    return [
      {
        type: 'add',
        path: `src/views/${name || templateFolder}/index.vue`,
        templateFile: './templates/view/index.hbs',
        data: {
          name,
        },
      },
    ]
  },
}
