/**
 * 内置主题定义
 * 提取自 editorStore.ts，集中管理所有预设主题
 */
import {
  basicTheme,
  customDefaultTheme,
  codeGithubTheme,
  auroraGlassTheme,
  bauhausTheme,
  knowledgeBaseTheme,
  morandiForestTheme,
  ecommerceRedTheme,
  ecommerceOrangeTheme,
  lifeFreshTheme,
} from "@linxi/core";

// 从 ThemeDesigner 导入共享类型（解决类型重复定义问题）
import type {
  DesignerVariables,
  HeadingStyle,
} from "../../components/Theme/ThemeDesigner/types";
export type { DesignerVariables, HeadingStyle };

/**
 * 主题分类
 */
export type ThemeCategory =
  | "general"
  | "ecommerce"
  | "tech"
  | "life"
  | "finance"
  | "education";

export const categoryLabels: Record<ThemeCategory, string> = {
  general: "通用",
  ecommerce: "电商",
  tech: "科技",
  life: "生活",
  finance: "金融",
  education: "教育",
};

export const categoryOrder: ThemeCategory[] = [
  "general",
  "ecommerce",
  "tech",
  "life",
  "finance",
  "education",
];

/**
 * 自定义主题接口
 */
export interface CustomTheme {
  id: string;
  name: string;
  css: string;
  isBuiltIn: boolean;
  createdAt: string;
  updatedAt: string;
  /** 主题分类 */
  category?: ThemeCategory;
  /** 编辑模式：创建时确定，不可更改 */
  editorMode?: "visual" | "css";
  /** 可视化设计器变量，仅 visual 模式存在 */
  designerVariables?: DesignerVariables;
}

/**
 * 主题定义接口（简化版，用于向后兼容）
 */
export interface ThemeDefinition {
  id: string;
  name: string;
  css: string;
}

/**
 * 内置主题列表（精选 8 套，按排版形态差异化）
 */
export const builtInThemes: CustomTheme[] = [
  {
    id: "default",
    name: "璞素",
    css: basicTheme + "\n" + customDefaultTheme + "\n" + codeGithubTheme,
    isBuiltIn: true,
    category: "general",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "aurora-glass",
    name: "琉光",
    css: basicTheme + "\n" + auroraGlassTheme + "\n" + codeGithubTheme,
    isBuiltIn: true,
    category: "general",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "knowledge-base",
    name: "文渊",
    css: basicTheme + "\n" + knowledgeBaseTheme + "\n" + codeGithubTheme,
    isBuiltIn: true,
    category: "general",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "morandi-forest",
    name: "栖野",
    css: basicTheme + "\n" + morandiForestTheme + "\n" + codeGithubTheme,
    isBuiltIn: true,
    category: "general",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "ecommerce-red",
    name: "朱阙",
    css: basicTheme + "\n" + ecommerceRedTheme + "\n" + codeGithubTheme,
    isBuiltIn: true,
    category: "ecommerce",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "ecommerce-orange",
    name: "暖檀",
    css: basicTheme + "\n" + ecommerceOrangeTheme + "\n" + codeGithubTheme,
    isBuiltIn: true,
    category: "ecommerce",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "life-fresh",
    name: "清欢",
    css: basicTheme + "\n" + lifeFreshTheme,
    isBuiltIn: true,
    category: "life",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "bauhaus",
    name: "原素",
    css: basicTheme + "\n" + bauhausTheme + "\n" + codeGithubTheme,
    isBuiltIn: true,
    category: "general",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

/**
 * 默认主题列表（向后兼容格式）
 */
export const defaultThemes: ThemeDefinition[] = [
  {
    id: "default",
    name: "璞素",
    css: basicTheme + "\n" + customDefaultTheme + "\n" + codeGithubTheme,
  },
];

/**
 * 获取默认主题 CSS
 */
export function getDefaultThemeCSS(): string {
  return builtInThemes[0].css;
}
