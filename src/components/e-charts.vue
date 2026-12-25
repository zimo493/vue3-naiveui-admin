<template>
  <div ref="chart" :style="{ width, height }" />
</template>

<script setup lang="ts">
import type { EChartsOption } from "echarts";
import type { EChartsType } from "echarts/core";
import * as echarts from "echarts/core";
import { BarChart, LineChart } from "echarts/charts";
import { GridComponent, LegendComponent, TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([
  CanvasRenderer,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  BarChart,
  LineChart,
]);

defineOptions({ name: "ECharts" });

const {
  width = "100%",
  height = "100%",
  theme = "light",
} = defineProps({
  width: { type: String },
  height: { type: String },
  theme: { type: String },
});

const chartRef = useTemplateRef<HTMLDivElement>("chart");
const chartInstance = ref<EChartsType>();

/**
 * 初始化图表实例
 */
const init = async () => {
  await nextTick();
  if (!chartRef.value) return;

  // 复用已有实例避免重复初始化
  chartInstance.value = echarts.getInstanceByDom(chartRef.value);
  if (!chartInstance.value) {
    chartInstance.value = markRaw(
      echarts.init(chartRef.value, theme, {
        renderer: "canvas",
      }),
    );
  }
};

/**
 * 清空后设置完整配置
 */
const initOptions = async (options: EChartsOption) => {
  await nextTick();
  chartInstance.value?.clear();
  chartInstance.value?.setOption(options);
};

/**
 * 增量合并更新配置
 */
const updateCharts = async (options: EChartsOption) => {
  await nextTick();
  chartInstance.value?.setOption(options);
  chartInstance.value?.hideLoading();
};

onMounted(() => init());
onBeforeUnmount(() => chartInstance.value?.dispose());

// 容器尺寸变化时重绘
useResizeObserver(chartRef, () => {
  chartInstance.value?.resize();
});

/**
 * 暴露图表实例与配置方法
 */
defineExpose({
  getInstance: () => chartInstance.value,
  updateCharts,
  initOptions,
});
</script>
