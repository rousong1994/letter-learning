const { notEmpty } = require('../utils.js')
let {
  templateFolder,
} = require(`${process.cwd()}/src/config/setting.config.js`)
module.exports = {
  description: '创建curd',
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
    const properCaseName = '{{ properCase name }}'
    const dashCaseName = '{{ dashCase name }}'
    return [
      {
        type: 'add',
        path: `src/views/${name || templateFolder}/index.vue`,
        templateFile: './templates/curd/index.hbs',
        data: {
          dashCaseName,
        },
      },
      {
        type: 'add',
        path: `src/views/${
          name || templateFolder
        }/components/${properCaseName}Edit.vue`,
        templateFile: './templates/curd/edit.hbs',
        data: {
          name,
        },
      },
      {
        type: 'add',
        path: `mock/controller/${dashCaseName}.js`,
        templateFile: './templates/mock/index.hbs',
        data: {
          name,
        },
      },
      {
        type: 'add',
        path: `src/api/${dashCaseName}.js`,
        templateFile: './templates/api/index.hbs',
        data: {
          name,
        },
      },
    ]
  },
}
