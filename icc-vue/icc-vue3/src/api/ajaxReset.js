// import CONSTANTS from '@/constants/constants.js'
import axios from 'axios'
import utils from '../js/utils'

const instance = axios.create({
    timeout: 30000
})
export { instance }
/**
 * @method resetAjax ()ajax方法的封装
 * @param param.method 请求的方法
 * @param param.url 请求的地址
 * @param param.urlType 如何拼接地址 不存在用默认拼接; 1: host + url; 2: url
 * @param param.data 请求的数据
 * @param param.onSuccess 成功时需要的回调
 * @param param.onError 错误时需要的回调
 * @param param.sTipStr 成功时的提示
 * @param param.eTipStr 错误时的提示
 * @param param.isSNoTip   true说明成功的不需要弹提示，默认为false
 * @param param.isENoTip   true说明不需要错误的提示信息，默认为false
 * @param param.isNoLock true代表不需要锁屏
 * @param param.headers 对于特殊的请求头设置
 * @param param.jumpLogin  对于设备管理要使用401的状态吗，不做跳转登陆页操作，默认false
 * @param param.dealBlob 请求类型为blob时错误处理，onError方法返回错误json
 * @param param.noKeepAlive 是否绕开保活
 * @param {Object} param.metricsHeader 对接云迹，优先级高于metricsCode，当传入了metricsHeader时，会直接使用其作为云迹header请求，适用于多种接口代表一个行为的场景
 * @param {Array[String] | string} param.metricsCode ['action', 'evo-event'] 对接云迹，当前请求的行为事件 code，是一个数组，第一项是行为事件（行为事件国际化 key 值），第二项是子系统简称，可以不传（对应子系统的国际化 key 值），默认使用当前子系统
 */

export default (that) => {
    return async (param) => {
        let subKey = param.url.split("VERSION")[0]
        if (subKey.indexOf('/') === 0) {
            subKey = subKey.slice(1)
        }
        let subSystem = subKey ? subKey.includes('/') ? (subKey.split('/')[1] ? subKey.split('/')[1].replace(/\//g, '') : subKey.split('/')[0].replace(/\//g, '')) : subKey.replace(/\//g, '') : ''
        let apigw = 'evo-apigw/'
        let realVersion = localStorage[subSystem] ? localStorage[subSystem] : ''
        // 还未获取到版本号
        if (param.url.includes("VERSION") && !realVersion) {
            var succ = await utils.getVersionData()
            if (!succ) return
            realVersion = localStorage[subres.dataSystem] ? localStorage[subSystem] : ''
        }
        let path = ""
        switch (param.urlType) {
            case 1:
                // path = CONSTANTS.basePath + param.url
                break;
            case 2:
                path = param.url
                break;
            default:
                // path = CONSTANTS.basePath + apigw + param.url.replace('VERSION', realVersion )
                break;
        }
        let localLanguage = localStorage.language || navigator.language || navigator.browserLanguage
        if (localLanguage.indexOf('en') >= 0) {
            localLanguage = 'en-US'
        }
        else if (localLanguage.indexOf('zh') >= 0) {
            localLanguage = 'zh-CN'
        }
        if (!localStorage.clientType) {
            localStorage.clientType = 1
        }
        instance.defaults.headers.common['user-client'] = localStorage.clientType
        instance.defaults.headers.common['Accept-Language'] = localLanguage
        if (localStorage.accessToken) {
            instance.defaults.headers.common['Authorization'] = `bearer ${localStorage.getItem('accessToken')}`
        } else {
            // 删除残留的默认值，避免影响其他白名单接口
            delete instance.defaults.headers.common['Authorization']
        }
        instance.defaults.headers.common['timeOffset'] = new Date().getTimezoneOffset() * 60 * 1000
        let headers = param.headers || {}
        // 云迹对接请求头配置
        let metricsHeader = {}
        if (param.metricsHeader) {
            metricsHeader = param.metricsHeader
        } else {
            try {
                // let subSystemCode = CONSTANTS.subSystemCode ? CONSTANTS.subSystemCode : subSystem
                if (typeof param.metricsCode === 'string') {
                    param.metricsCode = [param.metricsCode, subSystemCode]
                }
                if (param.metricsCode instanceof Array) {
                    // metricsHeader = metrics(param.metricsCode[0], that.$t(param.metricsCode[1] ? param.metricsCode[1] : subSystemCode));
                }
            } catch (e) {
                console.warn("云迹header生成错误：", e)
            }
        }

        let sendData = {
            method: param.method,
            url: path,
            data: param.data || {},
            params: param.data && param.data.params ? param.data.params : {},
            headers: { ...headers, ...metricsHeader },
            timeout: isNaN(param.timeout) ? 30000 : Number(param.timeout),
            cancelToken: param.cancelToken ? param.cancelToken : null//axios内置手动取消请求的属性
        }
        param.responseType ? sendData.responseType = param.responseType : ''
        const dealData = async (result) => {
            let res = param.isParseHtml ? result : utils.decodeObj(result, 'match')
            //dealBlob = true时 处理 blob请求时错误，返回错误json
            if (param.dealBlob && param.responseType === 'blob' && res.data.type === 'application/json') {
                //blob接收时遇到错误的情况，将blob文件流转换成json
                res.data = await utils.blobtoJson(res.data)
                res = utils.decodeObj(res)
            }
            let codeArg = res.data.data ? (res.data.data.args ? res.data.data.args : res.data.data.value ? res.data.data.value : []) : []
            localStorage.tError = ''
            if (res.data.code === 0 || res.data.code === '0' || res.data.code === 1000 || res.data.success === true) {
                param.onSuccess && param.onSuccess(res)
                if (param.isSNoTip) {
                    return
                }
                let msg = param.sTipStr ? param.sTipStr : that.$t('operaterSuccess')
                !param.hideTip && that.$message.success(msg)
                //27001007代表当前token失效，需要去用refreshtoken请求新的token
            } else if (res.data.code === '27001007') {
                if (that.$route.path === '/login') {
                    return false
                }
                const refreshToken = localStorage.getItem('refreshToken')
                if (refreshToken !== 'undefined' && refreshToken) {
                    //获取新的token
                    let RefreshTokenState = await utils.SetRefreshToken(that)
                    if (!RefreshTokenState) {
                        return false
                    }
                    const accessToken = localStorage.accessToken
                    if (!param.noKeepAlive) {
                        let param2 = {
                            method: 'post',
                            url: `/evo-apigw/evo-brm/${localStorage['evo-brm']}/user/keepalive`,
                            headers: { 'Authorization': `bearer ${accessToken}` },
                            data: {
                                clientType: 1,
                                magicId: localStorage.magicId,
                                timeout: 10000
                            }
                        }
                        await instance(param2)
                    }
                    sendData.headers['Authorization'] = `bearer ${accessToken}`
                    const result = await instance(sendData)
                    dealData(result)
                    return
                }
                // 客户端没有refreshtoken
                if (localStorage.clientType === '2') {
                    return
                }
                //如果没有获取refreshtoken则跳到登录页，所以上个if逻辑必须要有跳出动作
                // window.location.href = "#/login"
                utils.toLogin()
            } else {
                param.onError && param.onError(res)
                if (param.isENoTip || param.hideTip) {
                    return
                }
                let defaultErrMsg = param.eTipStr ? param.eTipStr : 'ajaxDisconnect'
                let errMsg = res.data.code ? `error${res.data.code}` : defaultErrMsg
                let msg = param.eTipStr ? param.eTipStr : errMsg
                that.$message.error(that.$t(msg, codeArg))
            }
        }
        instance(sendData).then(result => dealData(result)).catch(function (e) {
            console.log('ajaxError', e)
            if (!param.jumpLogin && e.response && e.response.status && e.response.status === 401) {
                if (localStorage.clientType === '2' || localStorage.accessToken) {
                    console.log('/oauth/logout')
                    param.onError && param.onError(e)
                    return
                }
                axios({
                    method: 'get',
                    url: `/evo-apigw/evo-oauth/${localStorage['evo-oauth']}/oauth/logout`,
                    isNoLock: true,
                    isSNoTip: true,
                }).then((res) => {
                    // 默认不清除用户名、语言标识、记住密码、rememberToken、clientType、产品型号的缓存
                    utils.localSClear()
                    if (localStorage.clientType === '2') {
                        return
                    }
                    utils.toLogin()
                    // if(!!window.ActiveXObject || "ActiveXObject" in window)   {
                    //     window.location.reload()
                    // }
                }).catch((error) => {
                    console.log(error)
                })
            }
            if (e && e.message === 'Network Error') {
                that.$message.warning('网络错误或证书更改，请刷新页面重试！', 5)
                return
            }
            param.onError && param.onError(e)
            let cTime = new Date().getTime()
            let errorStatus = e.response && e.response.status ? e.response.status : ''
            if ((cTime - localStorage.errorTime < 200) && !param.isENoTip) {
                localStorage.tError = 'serverError'
                return
            }
            localStorage.errorTime = cTime
            let msg = param.eTipStr ? param.eTipStr : 'ajaxDisconnect'
            let errMsg = errorStatus ? `error${errorStatus}` : msg
            if (param.isENoTip || param.hideTip) {
                return
            }
            that.$message.error(that.$t(errMsg))
        })
    }
}
