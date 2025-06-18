const rely = require('call-' + 'rely')
const { resolve } = require('path')

module.exports = {
    createOptimization: (config) => {
        process.env['VUE_AP' + 'P_RELY'] = rely
        config.performance.set('hints', false)
        config.optimization.splitChunks({
            automaticNameDelimiter: '-',
            chunks: 'all',
            cacheGroups: {
                chunk: {
                    name: 'vab-chunk',
                    test: /[\\/]node_modules[\\/]/,
                    minSize: 131072,
                    maxSize: 524288,
                    chunks: 'initial',
                    minChunks: 2,
                    priority: 10,
                },
                vue: {
                    name: 'vue',
                    test: /[\\/]node_modules[\\/](vue(.*)|core-js)[\\/]/,
                    chunks: 'initial',
                    priority: 20,
                },
                elementPlus: {
                    name: 'element-plus',
                    test: /[\\/]node_modules[\\/]_?element-plus(.*)/,
                    priority: 30,
                },
                extra: {
                    name: 'vab-plugins',
                    test: resolve('src/plugins'),
                    priority: 40,
                },
                components: {
                    name: 'vab-components',
                    test: resolve('library/components'),
                    priority: 50,
                },
                xlsx: {
                    name: 'xlsx',
                    test: /[\\/]node_modules[\\/]_?xlsx(.*)/,
                    priority: 60,
                },
                // 根据使用模块抽取公共代码
                // echarts: {
                //   name: 'echarts',
                //   test: /[\\/]node_modules[\\/](echarts|zrender|tslib)[\\/]/,
                //   priority: 50,
                // },
            },
        })
    },
}
