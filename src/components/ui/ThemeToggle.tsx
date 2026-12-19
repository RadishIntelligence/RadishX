import { ToggleGroup } from "@radishintelligence/radish-ui-react";
import type { ThemePreference } from "../../app/theme";
import { MonitorIcon, MoonIcon, SunIcon } from "./Icons";

const THEME_ITEMS = [
  {
    value: "system",
    label: <MonitorIcon size={15} />,
    ariaLabel: "主题：跟随系统",
    title: "跟随系统",
  },
  {
    value: "light",
    label: <SunIcon size={15} />,
    ariaLabel: "主题：浅色",
    title: "浅色",
  },
  {
    value: "dark",
    label: <MoonIcon size={15} />,
    ariaLabel: "主题：深色",
    title: "深色",
  },
] as const;

export function ThemeToggle({
  preference,
  onChange,
}: {
  preference: ThemePreference;
  onChange: (next: ThemePreference) => void;
}) {
  return (
    <ToggleGroup
      type="single"
      size="sm"
      label="主题切换"
      className="rx-theme-toggle"
      value={preference}
      onValueChange={(value) => onChange(value as ThemePreference)}
      items={THEME_ITEMS}
    />
  );
}
