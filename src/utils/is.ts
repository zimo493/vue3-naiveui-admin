/**
 * 判断是否为 http(s) 外链地址
 */
export const isHttpUrl = (path?: string): boolean => (path ? /^https?:\/\//.test(path) : false);
