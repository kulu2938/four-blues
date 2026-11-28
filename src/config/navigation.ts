import { Compass, Newspaper, Swords, Users, type LucideIcon } from "lucide-react";

export type NavigationItem = {
  key: string;
  path: string;
  icon: LucideIcon;
  isContentType: boolean;
};

// 顺序与 keywords.json 的 categories 数组一致
export const NAVIGATION_CONFIG: NavigationItem[] = [
  { key: "community", path: "/community", icon: Users, isContentType: true },
  { key: "news", path: "/news", icon: Newspaper, isContentType: true },
  { key: "combat", path: "/combat", icon: Swords, isContentType: true },
  { key: "guide", path: "/guide", icon: Compass, isContentType: true },
];

export const CONTENT_TYPES = NAVIGATION_CONFIG.filter((item) => item.isContentType).map((item) => item.path.replace(/^\//, ""));
