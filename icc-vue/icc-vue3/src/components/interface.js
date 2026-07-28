/**
 * 登录接口
 * @module interface
 */
import request from '@/api/request'
console.log(request, 'api')
export default {
    /**
     * 获取登陆页信息（logo,下载链接，背景图）
     * @method getLoginInfo
     * GET /brm/evo-brm/v1.0/index
     * Response:
     * @returns {promise} results
     */
    getLoginInfo(mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-brm/VERSION/index`,
                isNoLock: true,
                isSNoTip: true,
                metricsHeader: mHeader,
                metricsCode: 'login-获取登陆页信息',
                headers: {
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    //获取logo等信息失败不阻塞登录流程
                    resolve(rel)
                }
            })
        })
    },
    /**
     * @method 获取系统类型
     */
    getProductType(mHeader) {
        return new Promise((resolve, reject) => {
            vue.ajaxReset({
                method: 'get',
                url: `evo-brm/VERSION/config/product`,
                isSNoTip: true,
                metricsHeader: mHeader,
                metricsCode: 'login-获取系统类型',
                headers: {
                    'Authorization': ''
                },
                onSuccess(res) {
                    resolve(res.data.data)
                },
                onError(res) {
                    reject(res)
                }
            })
        })
    },
    /**
     * @method 查询账号安全配置
     * @param params
     */
    getSecurityConfig(params, mHeader) {
        return new Promise((resolve, reject) => {
            vue.ajaxReset({
                method: 'get',
                url: `evo-brm/VERSION/config/select-safe-config`,
                data: params,
                metricsHeader: mHeader,
                metricsCode: 'login-查询账号安全配置',
                isSNoTip: true,
                onSuccess(res) {
                    resolve(res.data.data.value)
                },
                onError(res) {
                    reject(res)
                }
            })
        })
    },
    /**
     * @method 获取验证码
     * @param params
     */
    getCodeImg(mHeader) {
        return new Promise((resolve, reject) => {
            vue.ajaxReset({
                method: 'post',
                url: `evo-brm/VERSION/user/getCode`,
                metricsHeader: mHeader,
                metricsCode: 'login-获取验证码',
                headers: {
                    Authorization: ''
                },
                // data: params,
                isSNoTip: true,
                onSuccess(res) {
                    resolve(res.data.data)
                },
                onError(res) {
                    reject(res)
                }
            })
        })
    },
    /**
     * @method 获取验证码有效时间
     * @param params
     */
    getCodeTime(mHeader) {
        return new Promise((resolve, reject) => {
            vue.ajaxReset({
                method: 'get',
                url: `evo-brm/VERSION/user/getTime`,
                metricsHeader: mHeader,
                metricsCode: 'login-获取验证码有效时间',
                headers: {
                    Authorization: ''
                },
                // data: params,
                isSNoTip: true,
                onSuccess(res) {
                    resolve(res.data.data)
                },
                onError(res) {
                    reject(res)
                }
            })
        })
    },
    /**
     * @method 获取是否开启验证码
     * @param params
     */
    getCodeConfig(mHeader) {
        return new Promise((resolve, reject) => {
            vue.ajaxReset({
                method: 'get',
                url: `evo-brm/1.0.0/user/getCodeStat`,
                metricsHeader: mHeader,
                metricsCode: 'login-查询账号安全配置',
                headers: {
                    Authorization: ''
                },
                // data: params,
                isSNoTip: true,
                onSuccess(res) {
                    resolve(res.data.data)
                },
                onError(res) {
                    reject(res)
                }
            })
        })
    },
    /**
     * 账号密码登录：refreshToken
     * @method login
     * @param {Object}
     * {
     *  'username': userName, 账号
     *  'refresh_token': refreshToken, 刷新token
        'password': password, 密码
        'grant_type':'password', 登录方式
        'client_id':'web_client',
        "client_secret":'web_client'
     * }
     * post /brm/evo-oauth/v1.0/oauth/token
     * Response:
     * @returns {promise} results
     */
    login(userName, password, code, verifyCodeFlag, checked, publicKey, rememberFlag, mHeader) {
        let value = {
            'username': userName,
            'password': password,
            // 'code': code,
            'grant_type': 'password',
            'client_id': checked ? 'web_client_remember' : 'web_client',
            "client_secret": 'web_client',
            "public_key": publicKey,
            "rememberFlag": rememberFlag,
            "verifyCodeFlag": verifyCodeFlag
        }
        return request.post(
            '/evo-oauth/oauth/token',
            value,
            {
                headers: {
                    'content-type': 'application/x-www-form-urlencoded',
                    'Authorization': ''
                }
            })
    },
    /**
     * refresh_token登录
     * @method login
     * @param {Object}
     * {
    *       'refresh_token': refreshToken,
        'grant_type':'refresh_token',
        'client_id':'web_client',
        "client_secret":'web_client'
     * }
     * post /brm/evo-oauth/v1.0/oauth/token
     * Response:
     * @returns {promise} results
     */
    refreshLogin(checked, mHeader) {
        let value = {
            'refresh_token': localStorage.getItem("refreshToken"),
            'grant_type': 'refresh_token',
            'client_id': checked ? 'web_client_remember' : 'web_client',
            "client_secret": 'web_client'
        }

        return new Promise((resolve, reject) => {
            request({
                method: 'post',
                url: '/evo-oauth/oauth/token',
                // data: qs.stringify(value),
                data: value,
                metricsHeader: mHeader,
                metricsCode: 'login-refresh_token登录',
                isNoLock: true,
                isSNoTip: true,
                headers: {
                    'content-type': 'application/x-www-form-urlencoded',
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * 获取密码加密公钥
     * @method getPublicKey
     * @param {String} userName
     * GET /brm/evo-oauth/v1.0/oauth/publicKey
     * Response:
     * @returns {promise} results
     */
    getPublicKey(userName) {
        return request.get(
            // `evo-oauth/VERSION/oauth/public-key?username=${userName}`,
            `/evo-oauth/1.0.0/oauth/public-key?username=${userName}`,
            {},
            {
                headers: {
                    'Authorization': ''
                }
            })
    },
    /**
     * 获取brm公钥
     * @method getBrmPublicKey
     * Response:
     * @returns {promise} results
     */
    getBrmPublicKey(param, mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-brm/VERSION/encrypt/public-key?t=${new Date().getTime()}`,
                isNoLock: true,
                isSNoTip: true,
                metricsHeader: mHeader,
                metricsCode: 'login-获取brm公钥',
                headers: {
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * 判断下载资源有没有
     * @method judgeDownload
     * GET
     * Response:
     * @returns {promise} results
     */
    judgeDownload(url, mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: url,
                metricsHeader: mHeader,
                metricsCode: 'login-判断下载资源有没有',
                isNoLock: true,
                isSNoTip: true,
                timeout: 1000,
                type: 'head',
                headers: {
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * 获取用户设置的密码问题
     * @method getQuesionsList
     * @param {Object}  userId
     * get /brm/evo-brm/v1.0/secret-problem/list?userId=
     * Response:
     * @returns {promise} results
     */
    getQuesionsList(param, mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-brm/VERSION/secret-problem/list?userId=${param}`,
                metricsHeader: mHeader,
                metricsCode: 'login-获取用户设置的密码问题',
                isNoLock: true,
                isSNoTip: true,
                headers: {
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * 判断用户是否存在
     * @method checkUsername
     * @param {Object}
     * {
     *       loginName: this.userName
     * }
     * post /brm/evo-oauth/v1.0/oauth/token
     * Response:
     * @returns {promise} results
     */
    checkUsername(val, mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'post',
                url: 'evo-brm/VERSION/user/is-exist',
                data: val,
                metricsHeader: mHeader,
                metricsCode: 'login-判断用户是否存在',
                isSNoTip: true,
                isENoTip: true,
                isNoLock: true,
                headers: {
                    Authorization: ''
                },
                onSuccess(rel) {
                    resolve(rel.data.data)
                },
                onError(rel) {
                    reject(rel.data)
                }
            })
        })
    },
    /**
     * 判断问题是否正确
     * @method checkQuesions
     * @param {Object}
     * {
    *       userId: userId,  用户ID
        userSecretRelVOS:[{
            problemAnswer:'',  问题答案
            secretId:''  问题ID
        }]
     * }
     * post /brm/evo-brm/v1.0/secret-problem/verify
     * Response:
     * @returns {promise} results
     */
    checkQuesions(value, mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'post',
                url: 'evo-brm/VERSION/secret-problem/verify',
                data: value,
                metricsHeader: mHeader,
                metricsCode: 'login-判断密保问题是否正确',
                isSNoTip: true,
                isENoTip: true,
                isNoLock: true,
                headers: {
                    Authorization: ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * 重置密码
     * @method checkQuesions
     * @param {Object}
     * {
    *       id: '',              用户ID
        loginPass: password, 用户密码
        loginName:username,  用户姓名
        token:''             临时token
     * }
     * PUT /brm/evo-oauth/v1.0/oauth/reset/password
     * Response:
     * @returns {promise} results
     */
    setPassword(value, mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'put',
                url: 'evo-oauth/VERSION/oauth/reset/password',
                data: value,
                metricsHeader: mHeader,
                metricsCode: 'login-重置密码',
                isSNoTip: true,
                isNoLock: true,
                headers: {
                    Authorization: ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },

    /**
     * @method 获取用户密码强度
     */
    getConfig(mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-brm/VERSION/config/without-oauth/select-password-strength`,
                metricsHeader: mHeader,
                metricsCode: 'login-获取用户密码强度',
                isNoLock: true,
                isSNoTip: true,
                headers: {
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * 记住密码登录
     * @method checkQuesions
     * @param {Object} param 用记住密码方式登录，需要传入的值
     * @returns {promise} results
     */
    rememberPwd(param, mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'post',
                url: 'evo-oauth/VERSION/oauth/remember/token',
                data: param,
                metricsHeader: mHeader,
                metricsCode: 'login-记住密码登录',
                isSNoTip: true,
                isNoLock: true,
                headers: {
                    Authorization: ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * 获取版本信息
     * @method getVersion
     * @returns {Object} results
     */
    getVersion(mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-brm/VERSION/config/get-version`,
                metricsHeader: mHeader,
                metricsCode: 'login-获取所有子系统版本信息',
                isNoLock: true,
                isSNoTip: true,
                isENoTip: true,
                headers: {
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * 获取版本信息
     * @method getVersion
     * @returns {Object} results
     */
    getBrmVersion(mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-brm/version`,
                metricsHeader: mHeader,
                metricsCode: 'login-获取brm版本信息',
                isNoLock: true,
                isSNoTip: true,
                isENoTip: true,
                headers: {
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /* 查询用户信息，判断是否第一次登录，确定应该跳转到home还是homePage */
    isInitialPassword(userId, mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-brm/VERSION/user/${userId}`,
                metricsHeader: mHeader,
                metricsCode: 'login-查询用户是否第一次登录',
                isNoLock: true,
                isENoTip: true,
                isSNoTip: true,
                onSuccess(rel) {
                    resolve(rel.data.data)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * @method getAllQuesions() 获取密保问题
     */
    getAllQuesions(param, mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-brm/VERSION/secret-problem/all?userId=${param}`,
                metricsHeader: mHeader,
                metricsCode: 'login-获取密保问题列表',
                isNoLock: true,
                isENoTip: true,
                isSNoTip: true,
                headers: {
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel.data.data)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * @method getNetworkConfig() 获取内外网配置信息
     */
    getNetworkConfig(mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-runs-adapt/VERSION/network/ng/query`,
                metricsHeader: mHeader,
                metricsCode: 'login-获取内外网配置信息',
                isNoLock: true,
                isENoTip: true,
                isSNoTip: true,
                headers: {
                    'Authorization': ''
                },
                onSuccess(rel) {
                    resolve(rel.data.data)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    },
    /**
     * 获取平台是否部署了证书
     */
    getCertificate(mHeader) {
        return new Promise((resolve, reject) => {
            request({
                method: 'get',
                url: `evo-runs/v1.0/auths/sysmenus/productInfo/query`,
                metricsHeader: mHeader,
                metricsCode: '获取产品类型',
                isNoLock: true,
                isSNoTip: true,
                isENoTip: true,
                urlType: 1,
                onSuccess(rel) {
                    resolve(rel.data.data)
                },
                onError(rel) {
                    reject(rel)
                }
            })
        })
    }
}
