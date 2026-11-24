import { defineMock } from "./base";

export default defineMock([
  {
    url: "analytics/visits/summary",
    method: ["GET"],
    body: {
      code: "00000",
      data: {
        todayUv: 169,
        yesterdayUv: 176,
        totalUv: 19985,
        todayPv: 1629,
        yesterdayPv: 1712,
        totalPv: 286086,
        uvGrowthRate: -0.0398,
        pvGrowthRate: -0.0485,
      },
      msg: "一切ok",
    },
  },
  {
    url: "analytics/visits/trend",
    method: ["GET"],
    body({ query }) {
      // 按查询的日期范围裁剪
      const dates = [
        "2026-09-19",
        "2026-09-20",
        "2026-09-21",
        "2026-09-22",
        "2026-09-23",
        "2026-09-24",
        "2026-09-25",
        "2026-09-26",
      ];
      const pvList = [652, 1835, 1492, 2131, 1951, 2048, 662, 204];
      const uvList = [75, 178, 193, 207, 202, 159, 55, 30];
      const start = String(query?.startDate ?? "");
      const end = String(query?.endDate ?? "");
      const keep = dates
        .map((date, index) => ({ date, index }))
        .filter((item) => (!start || item.date >= start) && (!end || item.date <= end));

      return {
        code: "00000",
        data: {
          startDate: keep.length ? keep[0].date : start,
          endDate: keep.length ? keep[keep.length - 1].date : end,
          points: keep.map((item) => ({
            date: item.date,
            pv: pvList[item.index],
            uv: uvList[item.index],
          })),
        },
        msg: "一切ok",
      };
    },
  },
  {
    url: "analytics/users/summary",
    method: ["GET"],
    body: {
      code: "00000",
      data: { total: 128 },
      msg: "一切ok",
    },
  },
]);
