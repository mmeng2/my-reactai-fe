export * from "./global";

const wsProtocol = location?.protocol === 'http:' ? 'ws' : 'wss';
const host = location.host;
export const asrUrlPrefix = `${wsProtocol}://${host}/subtitle/backend/asr?conversationId=`;
