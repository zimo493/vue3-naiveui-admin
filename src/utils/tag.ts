import type { TagProps } from "naive-ui";

// 后端标签样式映射：danger 对应 Naive UI 的 error
const TAG_TYPES: Record<string, TagProps["type"]> = {
  primary: "primary",
  success: "success",
  warning: "warning",
  info: "info",
  danger: "error",
  error: "error",
};

/**
 * 后端标签样式转为 Naive UI 标签类型
 */
export function toTagType(tagType?: string): TagProps["type"] | undefined {
  if (!tagType) return undefined;

  return TAG_TYPES[tagType.toLowerCase()] ?? "default";
}
