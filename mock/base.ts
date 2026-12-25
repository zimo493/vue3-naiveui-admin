import { createDefineMock } from "vite-plugin-mock-dev-server";

// mock url 需为完整请求路径：VITE_API_BASE + /api/v1 + 业务路径（如 /dev-api/api/v1/users）
const API_BASE = `${import.meta.env.VITE_API_BASE ?? "/dev-api"}`.replace(/\/+$/, "");
const API_VERSION = "/api/v1";

export const defineMock = createDefineMock((mock) => {
  // 拼接完整请求路径：/dev-api/api/v1/users
  mock.url = `${API_BASE}${API_VERSION}/${`${mock.url}`.replace(/^\/+/, "")}`;
});
