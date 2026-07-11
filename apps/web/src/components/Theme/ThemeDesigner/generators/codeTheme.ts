/**
 * 获取代码主题 CSS
 */
export function getCodeThemeCSS(themeId: string): string {
  const themes: Record<string, string> = {
    github: `
            #linxi .hljs-comment, #linxi .hljs-quote { color: #998; font-style: italic; }
            #linxi .hljs-keyword, #linxi .hljs-selector-tag, #linxi .hljs-subst { color: #333; font-weight: bold; }
            #linxi .hljs-string, #linxi .hljs-doctag { color: #d14; }
            #linxi .hljs-title, #linxi .hljs-section, #linxi .hljs-selector-id { color: #900; font-weight: bold; }
            #linxi .hljs-type, #linxi .hljs-class .hljs-title { color: #458; font-weight: bold; }
            #linxi .hljs-variable, #linxi .hljs-template-variable { color: #008080; }
            #linxi .hljs-attr { color: #000080; }
        `,
    monokai: `
            #linxi .hljs { color: #f8f8f2; }
            #linxi .hljs-comment, #linxi .hljs-quote { color: #75715e; }
            #linxi .hljs-keyword, #linxi .hljs-selector-tag, #linxi .hljs-literal { color: #f92672; }
            #linxi .hljs-string, #linxi .hljs-attr { color: #e6db74; }
            #linxi .hljs-title, #linxi .hljs-section { color: #a6e22e; }
            #linxi .hljs-type, #linxi .hljs-class .hljs-title { color: #66d9ef; font-style: italic; }
            #linxi .hljs-built_in, #linxi .hljs-selector-attr { color: #ae81ff; }
        `,
    vscode: `
            #linxi .hljs { color: #d4d4d4; }
            #linxi .hljs-comment { color: #6a9955; }
            #linxi .hljs-keyword { color: #569cd6; }
            #linxi .hljs-string { color: #ce9178; }
            #linxi .hljs-literal { color: #569cd6; }
            #linxi .hljs-number { color: #b5cea8; }
            #linxi .hljs-function { color: #dcdcaa; }
            #linxi .hljs-class { color: #4ec9b0; }
            #linxi .hljs-attr { color: #9cdcfe; }
        `,
    "night-owl": `
            #linxi .hljs { color: #d6deeb; }
            #linxi .hljs-comment { color: #637777; font-style: italic; }
            #linxi .hljs-keyword { color: #c792ea; }
            #linxi .hljs-selector-tag { color: #ff5874; }
            #linxi .hljs-string { color: #ecc48d; }
            #linxi .hljs-variable { color: #addb67; }
            #linxi .hljs-number { color: #f78c6c; }
            #linxi .hljs-function { color: #82aaff; }
            #linxi .hljs-attr { color: #7fdbca; }
        `,
    dracula: `
            #linxi .hljs { color: #f8f8f2; }
            #linxi .hljs-comment { color: #6272a4; }
            #linxi .hljs-keyword { color: #ff79c6; }
            #linxi .hljs-selector-tag { color: #ff79c6; }
            #linxi .hljs-literal { color: #bd93f9; }
            #linxi .hljs-string { color: #f1fa8c; }
            #linxi .hljs-variable { color: #50fa7b; }
            #linxi .hljs-number { color: #bd93f9; }
            #linxi .hljs-function { color: #50fa7b; }
            #linxi .hljs-class { color: #8be9fd; }
            #linxi .hljs-attr { color: #50fa7b; }
        `,
    "solarized-dark": `
            #linxi .hljs { color: #839496; }
            #linxi .hljs-comment { color: #586e75; font-style: italic; }
            #linxi .hljs-keyword { color: #859900; }
            #linxi .hljs-selector-tag { color: #859900; }
            #linxi .hljs-string { color: #2aa198; }
            #linxi .hljs-variable { color: #b58900; }
            #linxi .hljs-number { color: #d33682; }
            #linxi .hljs-function { color: #268bd2; }
            #linxi .hljs-attr { color: #b58900; }
        `,
    "solarized-light": `
            #linxi .hljs { color: #657b83; }
            #linxi .hljs-comment { color: #93a1a1; font-style: italic; }
            #linxi .hljs-keyword { color: #859900; }
            #linxi .hljs-selector-tag { color: #859900; }
            #linxi .hljs-string { color: #2aa198; }
            #linxi .hljs-variable { color: #b58900; }
            #linxi .hljs-number { color: #d33682; }
            #linxi .hljs-function { color: #268bd2; }
            #linxi .hljs-attr { color: #b58900; }
        `,
    xcode: `
            #linxi .hljs { color: #000000; }
            #linxi .hljs-comment { color: #007400; }
            #linxi .hljs-quote { color: #007400; }
            #linxi .hljs-keyword { color: #aa0d91; }
            #linxi .hljs-selector-tag { color: #aa0d91; }
            #linxi .hljs-literal { color: #aa0d91; }
            #linxi .hljs-string { color: #c41a16; }
            #linxi .hljs-attr { color: #836C28; }
            #linxi .hljs-title { color: #1c00cf; }
            #linxi .hljs-section { color: #1c00cf; }
            #linxi .hljs-type { color: #5c2699; }
            #linxi .hljs-class .hljs-title { color: #5c2699; }
            #linxi .hljs-variable { color: #3f6e74; }
            #linxi .hljs-built_in { color: #5c2699; }
            #linxi .hljs-number { color: #1c00cf; }
        `,
    "atom-one-light": `
            #linxi .hljs { color: #383a42; }
            #linxi .hljs-comment { color: #a0a1a7; font-style: italic; }
            #linxi .hljs-keyword { color: #a626a4; }
            #linxi .hljs-selector-tag { color: #e45649; }
            #linxi .hljs-string { color: #50a14f; }
            #linxi .hljs-variable { color: #986801; }
            #linxi .hljs-number { color: #986801; }
            #linxi .hljs-function { color: #4078f2; }
            #linxi .hljs-attr { color: #986801; }
            #linxi .hljs-class .hljs-title { color: #c18401; }
            #linxi .hljs-type { color: #986801; }
            #linxi .hljs-built_in { color: #c18401; }
        `,
  };
  return themes[themeId] || "";
}
