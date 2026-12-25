<script setup lang="ts">
import { Icon } from "@iconify/vue";

interface IconProps {
  /** 图标名称 */
  icon?: string;
  /** 图标颜色 */
  color?: string;
  /** 图标大小 */
  size?: number;
  /** 图标深度 */
  depth?: 1 | 2 | 3 | 4 | 5;
}

const localSvgs = import.meta.glob<string>("@/assets/svg-icons/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

const props = withDefaults(defineProps<IconProps>(), {
  size: 18,
});

const isLocal = computed(() => props.icon?.startsWith("local:"));

/**
 * 按 local: 前缀名取本地 SVG 原文
 */
function getLocalIcon(icon: string) {
  const svgName = icon.replace("local:", "");

  return localSvgs[`/src/assets/svg-icons/${svgName}.svg`];
}
</script>

<template>
  <n-icon v-if="icon" :size="size" :depth="depth" :color="color">
    <template v-if="isLocal">
      <i v-html="getLocalIcon(icon)" />
    </template>
    <template v-else>
      <Icon :icon="icon" />
    </template>
  </n-icon>
</template>
