import { createHttpRequest } from './req';
import { urlPrefix } from "@/consts";

const ReqConfig: any = {
    baseURL: urlPrefix,
    handleResponse(response: any) {
        // console.log(response);
        const { status, data } = response || {};
        if ([200].includes(status)) {
            return data;
        }
        return response
    },
    handleResponseError(error: any = {}) {
        const { response } = error;
        console.error(`☠[系统错误]`, response);
        // if (undefined !== response.status) {
        //     if (0 === response.status) {
        //         message.error(`网络或其他未知问题`);
        //     } else {
        //         message.error(`${response.status} ${response.statusText}`);
        //     }
        // } else {
        //     message.error(JSON.stringify(response));
        //     // message.error("系统异常，请联系系统管理员处理。");
        // }
        throw new Error(response);
    },
};

const $httpRequest = createHttpRequest(ReqConfig);

// 返回完整的response
const $httpRequestRes = createHttpRequest({
    ...ReqConfig, handleResponse: (response: any) => {
        return response
    }
});

const $HTTP = {
    GET: function (url: string, params?: any, headers?: any) {
        return $httpRequest('GET', url, params, headers, undefined, undefined, undefined);
    },
    POST: function (url: string, params?: any, headers?: any) {
        return $httpRequest('POST', url, params, headers, undefined, undefined, undefined);
    },
    PUT: function (url: string, params?: any, headers?: any) {
        return $httpRequest('PUT', url, params, headers, undefined, undefined, undefined);
    },
    PATCH: function (url: string, params?: any, headers?: any) {
        return $httpRequest('PATCH', url, params, headers, undefined, undefined, undefined);
    },
    DELETE: function (url: string, params?: any, headers?: any) {
        return $httpRequest('DELETE', url, params, headers, undefined, undefined, undefined);
    },
    UPLOAD: function (
        url: string,
        params?: any,
        onUploadProgress?: any,
        headers?: any,
    ) {
        const _params = new FormData();
        for (const i in params) {
            _params.append(i, params[i]);
        }
        return $httpRequest('POST', url, _params, { 'Content-Type': 'multipart/form-data', ...headers }, onUploadProgress, undefined, undefined);
    },
    DOWNLOAD: function (method: string = 'GET', url: string, params?: any, headers?: any, onUploadProgress?: any, cancelToken?: any, responseType: string = 'blob') {
        return $httpRequestRes(method, url, params, headers, onUploadProgress, cancelToken, responseType);
    },
};
export default $HTTP;
