import type { StatusTone } from "@radishintelligence/radish-ui-react";

export function statusTone(status: string): StatusTone {
  const normalized = status.trim().toLowerCase();
  if (
    normalized.includes("released") ||
    normalized.includes("available") ||
    normalized === "官网主域" ||
    normalized === "官网" ||
    normalized === "web 入口"
  ) {
    return "success";
  }
  if (
    normalized.includes("preview") ||
    normalized.includes("设计系统") ||
    normalized.includes("共享基础设施")
  ) {
    return "info";
  }
  return "neutral";
}
