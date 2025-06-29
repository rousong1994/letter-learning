import request from '@/utils/request'

export function getList() {
    const params: any = {}

    if (process.env.NODE_ENV === 'production') {
        const githubUserName = process.env.VUE_GITHUB_USER_NAME || ''
        params.u = btoa(githubUserName)
    }

    return request({
        url: 'https://api.vuejs-core.cn/getDescription',
        method: 'get',
        params,
    })
}
