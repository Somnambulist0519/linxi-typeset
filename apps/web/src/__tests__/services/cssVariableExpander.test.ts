import { describe, expect, it } from "vitest";
import { expandCSSVariables } from "../../services/cssVariableExpander";

describe("expandCSSVariables", () => {
  it("expands simple var() references", () => {
    const css = `
      #linxi { --linxi-font-size: 14px; --linxi-text-color: #333; }
      #linxi p { font-size: var(--linxi-font-size); color: var(--linxi-text-color); }
    `;
    const result = expandCSSVariables(css);

    expect(result).toContain("font-size: 14px");
    expect(result).toContain("color: #333");
    expect(result).not.toContain("var(--linxi-font-size)");
    expect(result).not.toContain("var(--linxi-text-color)");
  });

  it("removes custom property declarations", () => {
    const css = `
      #linxi { --linxi-font-size: 14px; font-family: serif; }
      #linxi p { font-size: var(--linxi-font-size); }
    `;
    const result = expandCSSVariables(css);

    expect(result).not.toMatch(/--linxi-font-size\s*:/);
    expect(result).toContain("font-family: serif");
    expect(result).toContain("font-size: 14px");
  });

  it("removes empty rule blocks after stripping declarations", () => {
    const css = `
      #linxi { --linxi-font-size: 14px; }
      #linxi p { font-size: var(--linxi-font-size); }
    `;
    const result = expandCSSVariables(css);

    // 只含变量声明的规则块应被移除
    expect(result).not.toMatch(/#linxi\s*\{\s*\}/);
    expect(result).toContain("font-size: 14px");
  });

  it("handles var() with fallback", () => {
    const css = `
      #linxi p { color: var(--undefined-var, #999); }
    `;
    const result = expandCSSVariables(css);

    expect(result).toContain("color: #999");
    expect(result).not.toContain("var(");
  });

  it("resolves chained variable references", () => {
    const css = `
      #linxi { --a: 16px; --b: var(--a); }
      #linxi p { font-size: var(--b); }
    `;
    const result = expandCSSVariables(css);

    expect(result).toContain("font-size: 16px");
    expect(result).not.toContain("var(");
  });

  it("falls back on circular variable references", () => {
    const css = `
      #linxi { --a: var(--b); --b: var(--a); }
      #linxi p { color: var(--a, #fallback); }
    `;
    const result = expandCSSVariables(css);

    expect(result).toContain("color: #fallback");
    expect(result).not.toContain("var(--a");
    expect(result).not.toContain("var(--b");
  });

  it("returns css unchanged when no var() present", () => {
    const css = "#linxi p { font-size: 14px; color: #333; }";
    expect(expandCSSVariables(css)).toBe(css);
  });

  it("returns empty string for empty input", () => {
    expect(expandCSSVariables("")).toBe("");
  });

  it("handles rgba and complex values", () => {
    const css = `
      #linxi { --linxi-primary: #1677ff; --linxi-primary-20: rgba(22, 119, 255, 0.12); }
      #linxi strong { background: var(--linxi-primary-20); color: var(--linxi-primary); }
    `;
    const result = expandCSSVariables(css);

    expect(result).toContain("background: rgba(22, 119, 255, 0.12)");
    expect(result).toContain("color: #1677ff");
    expect(result).not.toContain("var(");
  });

  it("handles nested var() in fallback", () => {
    const css = `
      #linxi { --linxi-primary: blue; }
      #linxi a { color: var(--missing, var(--linxi-primary)); }
    `;
    const result = expandCSSVariables(css);

    expect(result).toContain("color: blue");
    expect(result).not.toContain("var(");
  });

  it("preserves non-variable properties in mixed rule blocks", () => {
    const css = `
      #linxi { --linxi-font-size: 14px; padding: 0 8px; color: #333; overflow-wrap: break-word; }
    `;
    const result = expandCSSVariables(css);

    expect(result).toContain("padding: 0 8px");
    expect(result).toContain("color: #333");
    expect(result).toContain("overflow-wrap: break-word");
    expect(result).not.toMatch(/--linxi-font-size\s*:/);
  });
});
