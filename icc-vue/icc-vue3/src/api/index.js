import axiosInstance from "./ajaxReset";


export const loginApi = () => {
    return axiosInstance({
        method: 'POST',
        url: `evo-log/VERSION/operatelog/page`,
        metricsHeader: mHeader,
        metricsCode: '查询操作日志列表',
        isNoLock: true,
        data: params,
        isSNoTip: true,
        onSuccess(rel) {
            resolve(rel.data.data)
        },
        onError(rel) {
            reject(rel)
        }
    })
}