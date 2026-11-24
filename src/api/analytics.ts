import { get } from "@/utils";

const ANALYTICS_BASE_URL = "/api/v1/analytics";

export default {
  /**
   * 获取访问汇总
   */
  getVisitSummary: () => get<Analytics.VisitSummary>(`${ANALYTICS_BASE_URL}/visits/summary`),

  /**
   * 获取访问趋势
   * @param params 查询参数
   */
  getVisitTrend: (params: Analytics.VisitTrendQuery) =>
    get<Analytics.VisitTrend>(`${ANALYTICS_BASE_URL}/visits/trend`, params),

  /**
   * 获取用户汇总
   */
  getUserSummary: () => get<Analytics.UserSummary>(`${ANALYTICS_BASE_URL}/users/summary`),
};
