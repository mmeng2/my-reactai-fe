import axios from "axios";

const defaultHeaders = () => ({
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "x-requested-with,content-type",
});

export const createHttpRequest = function ({
                                               handleRequest,
                                               handleResponse,
                                               handleResponseError,
                                               baseURL = '',
                                           }: any = {}) {
    const http = axios.create({
        baseURL: baseURL,
        withCredentials: true,
    });

    // 拦截器
    http.interceptors.request.use(
        function (config) {
            return 'function' === typeof handleRequest ? handleRequest(config) : config;
        },
        function (error) {
            // 请求错误
            console.error(error);
            return Promise.reject(error);
        }
    );
    http.interceptors.response.use(
        function (response) {
            return 'function' === typeof handleResponse ? handleResponse(response) : response;
        },
        function (error) {
            console.error(error);
            return 'function' === typeof handleResponseError ? handleResponseError(error) : Promise.reject(error);
        }
    );

    /**
     * define http method for get/delete/post/put request
     * @param method
     * @param url
     * @param data
     * @param headers
     * @returns {Promise}
     */
    return (
        method: string,
        url: string,
        params?: any,
        headers?: any,
        onUploadProgress?: any,
        cancelToken?: any,
        responseType?: any
    ) => {
        return http({
            method,
            url: url,
            data: ['POST', 'PUT', 'PATCH'].includes(method) ? params : null,
            params: ['GET', 'DELETE'].includes(method) ? params : null,
            headers: headers || defaultHeaders(),
            onUploadProgress,
            cancelToken,
            responseType,
        });
    }
};
