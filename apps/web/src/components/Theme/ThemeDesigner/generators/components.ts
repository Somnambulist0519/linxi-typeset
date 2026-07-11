import type { DesignerVariables } from "../types";
import { getCodeThemeCSS } from "./codeTheme";

interface ComponentPresets {
  quotePreset: { base: string; extra: string };
}

export function generateComponents(
  v: DesignerVariables,
  presets: ComponentPresets,
): string {
  const { quotePreset } = presets;
  const underlineStyle = "var(--linxi-underline-style)";
  const underlineColor = "var(--linxi-underline-color)";
  const hrColor = "var(--linxi-hr-color)";
  const hrHeight = "var(--linxi-hr-height)";

  return `#linxi blockquote, 
#linxi .multiquote-1, 
#linxi .multiquote-2, 
#linxi .multiquote-3 {
  margin: var(--linxi-paragraph-margin) 0 !important;
  padding: var(--linxi-quote-padding-y) var(--linxi-quote-padding-x);
  ${quotePreset.base}
}
#linxi blockquote p,
#linxi .multiquote-1 p,
#linxi .multiquote-2 p,
#linxi .multiquote-3 p { 
  color: var(--linxi-quote-text-color); 
  margin: 0 !important;
  font-size: var(--linxi-quote-font-size);
  line-height: var(--linxi-quote-line-height);
  ${v.quoteTextCentered ? "text-align: center !important;" : ""}
}

#linxi pre {
  margin: var(--linxi-paragraph-margin) 0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

#linxi pre code {
  display: block;
  background: transparent;
  font-size: var(--linxi-code-font-size);
  padding: 16px;
  margin: 0;
  overflow-x: auto;
  white-space: pre;
  border-radius: 0;
  word-wrap: normal;
  word-break: keep-all;
  text-align: left;
  letter-spacing: 0;
  word-spacing: 0;
  min-width: max-content;
}

#linxi pre.custom {
  position: relative;
  margin: var(--linxi-paragraph-margin) 0;
  background: var(--linxi-code-background);
  border-radius: 8px;
  overflow: hidden;
}

#linxi pre.custom > .mac-sign {
  display: ${v.showMacBar ? "block" : "none"};
  line-height: 0;
}

${getCodeThemeCSS(v.codeTheme)}

#linxi code {
  color: var(--linxi-inline-code-color);
  background: var(--linxi-inline-code-background);
  padding: 2px 4px;
  border-radius: ${v.inlineCodeStyle === "rounded" ? "12px" : v.inlineCodeStyle === "github" ? "4px" : "2px"};
  font-size: 0.9em;
  font-family: Menlo, Monaco, Consolas, "Courier New", monospace;
  white-space: normal;
  letter-spacing: 0;
  ${v.inlineCodeStyle === "github" ? "border: 1px solid rgba(0,0,0,0.06);" : ""}
  ${v.inlineCodeStyle === "color-text" ? `background: transparent; font-weight: bold; border-bottom: 2px solid var(--linxi-primary-color-50);` : ""}
}

/* 代码块样式需要更高优先级覆盖行内代码样式 */
#linxi pre code,
#linxi pre code.hljs {
  white-space: pre;
  text-align: left;
  letter-spacing: 0;
  word-spacing: 0;
}

#linxi a {
  color: var(--linxi-link-color);
  text-decoration: none;
  border-bottom: ${v.linkUnderline ? `1px solid var(--linxi-link-color)` : "none"};
  word-break: break-all;
}

#linxi em {
  font-style: italic;
  color: var(--linxi-italic-color);
}

#linxi del {
  text-decoration: line-through;
  color: var(--linxi-del-color);
}

#linxi u {
  text-decoration-line: underline;
  text-decoration-style: ${underlineStyle};
  text-underline-offset: 0.18em;
  text-decoration-thickness: 1px;
  text-decoration-color: ${underlineColor};
}

#linxi mark {
  background: var(--linxi-mark-background);
  color: var(--linxi-mark-color);
  padding: 0 2px;
  border-radius: 2px;
}

#linxi hr {
  margin: var(--linxi-hr-margin) 0;
  border: 0;
  ${(() => {
    const style = v.hrStyle || "solid";
    const color = hrColor;
    const height = hrHeight;

    if (style === "pill") {
      return `
    height: ${height};
    background: ${color};
    width: 20%;
    margin-left: auto;
    margin-right: auto;
    border-radius: 8px;
      `;
    }

    return `
    border-top: ${height} ${style} ${color};
    `;
  })()}
}
#linxi table {
  width: 100%;
  border-collapse: collapse;
  margin: var(--linxi-paragraph-margin) 0;
}

#linxi th {
  background: var(--linxi-table-header-background);
  color: var(--linxi-table-header-color);
  font-weight: bold;
}

#linxi th, #linxi td {
  border: 1px solid var(--linxi-table-border-color);
  padding: 8px 12px;
  text-align: left;
}

${
  v.tableZebra
    ? `
#linxi tr:nth-child(even) {
  background: #fcfcfc;
}`
    : ""
}

#linxi img {
  display: block;
  max-width: 100%;
  height: auto;
  margin: var(--linxi-image-margin) auto;
  border-radius: var(--linxi-image-border-radius);
  box-shadow: var(--linxi-image-shadow);
}`;
}
