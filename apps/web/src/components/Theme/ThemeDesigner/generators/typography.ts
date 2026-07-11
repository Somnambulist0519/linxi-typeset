import type { DesignerVariables } from "../types";

interface HeadingPreset {
  content: string;
  extra: string;
}

interface TypographyPresets {
  h1Preset: HeadingPreset;
  h2Preset: HeadingPreset;
  h3Preset: HeadingPreset;
  h4Preset: HeadingPreset;
}

export function generateTypography(
  v: DesignerVariables,
  safeFontFamily: string,
  presets: TypographyPresets,
): string {
  const { h1Preset, h2Preset, h3Preset, h4Preset } = presets;

  return `#linxi p {
  font-family: ${safeFontFamily};
  font-size: var(--linxi-font-size);
  line-height: var(--linxi-line-height);
  margin: var(--linxi-paragraph-margin) 0;
  padding: var(--linxi-paragraph-padding) 0;
  letter-spacing: var(--linxi-letter-spacing);
  ${v.textIndent ? "text-indent: 2em;" : ""}
  ${v.textJustify ? "text-align: justify;" : ""}
}

#linxi li {
  font-family: ${safeFontFamily};
  margin: var(--linxi-list-spacing) 0;
  line-height: var(--linxi-line-height);
  letter-spacing: var(--linxi-letter-spacing);
}

#linxi h1 .content {
  font-size: var(--linxi-h1-font-size);
  color: var(--linxi-h1-color);
  font-weight: ${v.h1.fontWeight || "bold"};
  letter-spacing: ${v.h1.letterSpacing || 0}px;
  ${h1Preset.content}
}
#linxi h1 { margin: var(--linxi-h1-margin-top) 0 var(--linxi-h1-margin-bottom); ${v.h1.centered ? "text-align: center;" : ""} }

#linxi h2 .content {
  font-size: var(--linxi-h2-font-size);
  color: var(--linxi-h2-color);
  font-weight: ${v.h2.fontWeight || "bold"};
  letter-spacing: ${v.h2.letterSpacing || 0}px;
  ${h2Preset.content}
}
#linxi h2 { margin: var(--linxi-h2-margin-top) 0 var(--linxi-h2-margin-bottom); ${v.h2.centered ? "text-align: center;" : ""} }

#linxi h3 .content {
  font-size: var(--linxi-h3-font-size);
  color: var(--linxi-h3-color);
  font-weight: ${v.h3.fontWeight || "bold"};
  letter-spacing: ${v.h3.letterSpacing || 0}px;
  ${h3Preset.content}
}
#linxi h3 { margin: var(--linxi-h3-margin-top) 0 var(--linxi-h3-margin-bottom); ${v.h3.centered ? "text-align: center;" : ""} }

#linxi h4 .content {
  font-size: var(--linxi-h4-font-size);
  color: var(--linxi-h4-color);
  font-weight: ${v.h4.fontWeight || "bold"};
  letter-spacing: ${v.h4.letterSpacing || 0}px;
  ${h4Preset.content}
}
#linxi h4 { margin: var(--linxi-h4-margin-top) 0 var(--linxi-h4-margin-bottom); ${v.h4.centered ? "text-align: center;" : ""} }

#linxi ul { list-style-type: ${v.ulStyle}; padding-left: 20px; margin: var(--linxi-paragraph-margin) 0; font-size: ${!v.ulFontSize || v.ulFontSize === "inherit" ? "var(--linxi-font-size)" : v.ulFontSize}; }
#linxi ul ul { list-style-type: ${v.ulStyleL2}; margin: 4px 0; }
#linxi ol { list-style-type: ${v.olStyle}; padding-left: 20px; margin: var(--linxi-paragraph-margin) 0; font-size: ${!v.olFontSize || v.olFontSize === "inherit" ? "var(--linxi-font-size)" : v.olFontSize}; }
#linxi ol ol { list-style-type: ${v.olStyleL2}; margin: 4px 0; }
/* 列表符号颜色 */
#linxi ul li::marker,
  #linxi ol li::marker {
  color: var(--linxi-list-marker-color);
}
#linxi ul ul li::marker,
  #linxi ol ol li::marker,
    #linxi ul ol li::marker,
      #linxi ol ul li::marker {
  color: var(--linxi-list-marker-color-l2);
}`;
}
