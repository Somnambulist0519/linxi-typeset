import type { DesignerVariables } from "../types";

const toAlphaColor = (color: string, alpha: number): string => {
  const trimmed = color.trim();
  if (!trimmed) return color;

  if (trimmed.startsWith("#")) {
    const hex = trimmed.slice(1);
    const normalize = (value: string) =>
      value.length === 1 ? value + value : value;
    if (hex.length === 3 || hex.length === 4) {
      const r = parseInt(normalize(hex[0]), 16);
      const g = parseInt(normalize(hex[1]), 16);
      const b = parseInt(normalize(hex[2]), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    if (hex.length === 6 || hex.length === 8) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }

  const rgbMatch =
    trimmed.match(/^rgb\s*\(\s*([^,]+)\s*,\s*([^,]+)\s*,\s*([^,]+)\s*\)$/i) ||
    trimmed.match(
      /^rgba\s*\(\s*([^,]+)\s*,\s*([^,]+)\s*,\s*([^,]+)\s*,\s*[^)]+\)$/i,
    );
  if (rgbMatch) {
    const [, r, g, b] = rgbMatch;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  const hslMatch =
    trimmed.match(/^hsl\s*\(\s*([^,]+)\s*,\s*([^,]+)\s*,\s*([^,]+)\s*\)$/i) ||
    trimmed.match(
      /^hsla\s*\(\s*([^,]+)\s*,\s*([^,]+)\s*,\s*([^,]+)\s*,\s*[^)]+\)$/i,
    );
  if (hslMatch) {
    const [, h, s, l] = hslMatch;
    return `hsla(${h}, ${s}, ${l}, ${alpha})`;
  }

  return color;
};

export function generateVariables(
  v: DesignerVariables,
  safeFontFamily: string,
): string {
  const primaryColor20 = toAlphaColor(v.primaryColor, 0.12);
  const primaryColor30 = toAlphaColor(v.primaryColor, 0.18);
  const primaryColor50 = toAlphaColor(v.primaryColor, 0.5);
  const underlineStyle = v.underlineStyle || "solid";
  const underlineColor = v.underlineColor || "currentColor";
  return `#linxi {
  /* CSS 变量 - 可在 CSS 编辑模式下覆盖 */
  /* 全局 */
  --linxi-page-padding: ${v.pagePadding ?? 8}px;
  --linxi-font-size: ${v.fontSize};
  --linxi-line-height: ${v.lineHeight};
  --linxi-paragraph-margin: ${v.paragraphMargin}px;
  --linxi-paragraph-padding: ${v.paragraphPadding ?? 0}px;
  --linxi-text-color: ${v.paragraphColor};
  --linxi-primary-color: ${v.primaryColor};
  --linxi-primary-color-20: ${primaryColor20};
  --linxi-primary-color-30: ${primaryColor30};
  --linxi-primary-color-50: ${primaryColor50};
  --linxi-letter-spacing: ${v.baseLetterSpacing || 0}px;
  --linxi-underline-style: ${underlineStyle};
  --linxi-underline-color: ${underlineColor};
  
  /* 标题 */
  --linxi-h1-font-size: ${v.h1.fontSize}px;
  --linxi-h1-color: ${v.h1.color};
  --linxi-h1-margin-top: ${v.h1.marginTop}px;
  --linxi-h1-margin-bottom: ${v.h1.marginBottom}px;
  --linxi-h2-font-size: ${v.h2.fontSize}px;
  --linxi-h2-color: ${v.h2.color};
  --linxi-h2-margin-top: ${v.h2.marginTop}px;
  --linxi-h2-margin-bottom: ${v.h2.marginBottom}px;
  --linxi-h3-font-size: ${v.h3.fontSize}px;
  --linxi-h3-color: ${v.h3.color};
  --linxi-h3-margin-top: ${v.h3.marginTop}px;
  --linxi-h3-margin-bottom: ${v.h3.marginBottom}px;
  --linxi-h4-font-size: ${v.h4.fontSize}px;
  --linxi-h4-color: ${v.h4.color};
  --linxi-h4-margin-top: ${v.h4.marginTop}px;
  --linxi-h4-margin-bottom: ${v.h4.marginBottom}px;
  
  /* 代码 */
  --linxi-code-background: ${v.codeBackground};
  --linxi-code-font-size: ${v.codeFontSize}px;
  --linxi-inline-code-color: ${v.inlineCodeColor};
  --linxi-inline-code-background: ${v.inlineCodeBackground};
  
  /* 引用 */
  --linxi-quote-background: ${v.quoteBackground};
  --linxi-quote-border-color: ${v.quoteBorderColor};
  --linxi-quote-border-width: ${v.quoteBorderWidth}px;
  --linxi-quote-border-style: ${v.quoteBorderStyle};
  --linxi-quote-text-color: ${v.quoteTextColor};
  --linxi-quote-font-size: ${v.quoteFontSize}px;
  --linxi-quote-line-height: ${v.quoteLineHeight};
  --linxi-quote-padding-x: ${v.quotePaddingX}px;
  --linxi-quote-padding-y: ${v.quotePaddingY}px;
  
  /* 图片 */
  --linxi-image-margin: ${v.imageMargin}px;
  --linxi-image-border-radius: ${v.imageBorderRadius}px;
  --linxi-image-shadow: ${v.imageShadow ? "0 4px 12px rgba(0, 0, 0, 0.12)" : "none"};
  --linxi-image-caption-color: ${v.imageCaptionColor};
  --linxi-image-caption-font-size: ${v.imageCaptionFontSize}px;
  --linxi-image-caption-align: ${v.imageCaptionTextAlign};
  
  /* 链接与文本 */
  --linxi-link-color: ${v.linkColor || v.primaryColor};
  --linxi-italic-color: ${v.italicColor};
  --linxi-del-color: ${v.delColor};
  --linxi-mark-background: ${v.markBackground};
  --linxi-mark-color: ${v.markColor};
  
  /* 表格 */
  --linxi-table-header-background: ${v.tableHeaderBackground};
  --linxi-table-header-color: ${v.tableHeaderColor};
  --linxi-table-border-color: ${v.tableBorderColor};
  
  /* 分割线 */
  --linxi-hr-color: ${v.hrColor};
  --linxi-hr-height: ${v.hrHeight}px;
  --linxi-hr-margin: ${v.hrMargin}px;
  
  /* 列表 */
  --linxi-list-spacing: ${v.listSpacing}px;
  --linxi-list-marker-color: ${v.listMarkerColor};
  --linxi-list-marker-color-l2: ${v.listMarkerColorL2};

  font-family: ${safeFontFamily};
  padding: 0 var(--linxi-page-padding);
  color: var(--linxi-text-color);
  overflow-wrap: break-word;
}`;
}
