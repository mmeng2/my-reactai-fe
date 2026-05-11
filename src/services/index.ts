import $HTTP from "@/utils/http.req";

// 测试
export const getTestApi = () => {
    return $HTTP.GET('/api/v1/llm');
};

// 获取办公室列表
export const getOfficeListApi = () => {
    return $HTTP.GET('/api/v1/public/workspaces');
};
