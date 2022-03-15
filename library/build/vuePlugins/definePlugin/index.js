const webpack = require('webpack')

const dev = process.env.NODE_ENV === 'development'
module.exports = dev
  ? {
      createDefinePlugin: () => [
        new webpack.DefinePlugin({
          __APP_INFO__: process.env.VUE_APP_INFO,
        }),
      ],
    }
  : {
      createDefinePlugin: () => [
        new webpack.DefinePlugin({
          __APP_INFO__: process.env.VUE_APP_INFO,
        }),
        // 为实现演示环境快速部署禁止文件拆分的太小，可能影响性能，如果介意请自行移除
        new webpack.optimize.MinChunkSizePlugin({
          minChunkSize: 1024 * 300,
        }),
      ],
    }
