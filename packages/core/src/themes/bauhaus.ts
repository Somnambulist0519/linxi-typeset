export const bauhausTheme = `/* 包豪斯风格 */
#linxi {
    padding: 30px 22px;
    max-width: 677px;
    margin: 0 auto;
    font-family: -apple-system, BlinkMacSystemFont, "Microsoft YaHei", sans-serif;
    color: #111;
    background-color: transparent;
    /* 透明背景，兼容微信深色模式 */
    /* 顶部红蓝条装饰 */
    border-top: 8px solid #D32F2F;
    border-bottom: 8px solid #1976D2;
    word-break: break-word;
}

#linxi p {
    margin: 24px 0;
    line-height: 1.8;
    text-align: justify;
    color: #333;
    font-size: 16px;
}

/* 一级标题 - 红色几何块 */
#linxi h1 {
    margin: 60px 0 40px;
    text-align: left;
}

#linxi h1 .content {
    font-size: 26px;
    font-weight: 900;
    color: #fff;
    background: #D32F2F;
    padding: 15px 25px;
    display: inline-block;
    /* 简单的直角矩形+硬阴影，兼容性最好且有力 */
    box-shadow: 6px 6px 0 #111;
    border: 2px solid #111;
}

#linxi h1 .prefix,
#linxi h1 .suffix {
    display: none;
}

/* 二级标题 - 蓝色圆形引导 */
#linxi h2 {
    margin: 50px 0 25px;
    text-align: left;
    display: flex;
    align-items: center;
}

#linxi h2 .content {
    font-size: 20px;
    font-weight: bold;
    color: #111;
    position: relative;
    padding-left: 20px;
    border-left: 10px solid #1976D2;
    /* 蓝色竖条 */
}

#linxi h2 .prefix,
#linxi h2 .suffix {
    display: none;
}

/* 三级标题 - 黄色下划线 */
#linxi h3 {
    margin: 30px 0 15px;
}

#linxi h3 .content {
    font-size: 18px;
    font-weight: bold;
    color: #111;
    border-bottom: 5px solid #FBC02D;
    display: inline-block;
    padding-bottom: 2px;
}

#linxi h3 .prefix,
#linxi h3 .suffix {
    display: none;
}

/* 四级标题 */
#linxi h4 {
    margin: 20px 0 10px;
}

#linxi h4 .content {
    font-size: 16px;
    font-weight: bold;
    color: #1976D2;
    background: #eee;
    padding: 4px 8px;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
    display: none;
}

/* 引用 - 几何框 */
#linxi .multiquote-1 {
    margin: 30px 0;
    padding: 20px;
    background: #f9f9f9;
    border: 2px solid #111;
    box-shadow: 5px 5px 0 #D32F2F;
}

#linxi .multiquote-1 p {
    color: #333;
    margin: 0;
    line-height: 1.7;
}

#linxi .multiquote-2 {
    margin: 28px 0;
    padding: 20px;
    background: #fff;
    border: 2px solid #111;
    box-shadow: 4px 4px 0 #1976D2;
}

#linxi .multiquote-2 p {
    color: #333;
    margin: 0;
}

#linxi .multiquote-3 {
    margin: 26px 0;
    padding: 18px;
    background: #fff;
    border: 2px solid #111;
    box-shadow: 3px 3px 0 #FBC02D;
}

#linxi .multiquote-3 p {
    color: #333;
    margin: 0;
}

/* 列表 */
#linxi ul {
    list-style: square;
    padding-left: 20px;
    margin: 20px 0;
    color: #D32F2F;
}

/* 有序列表 - 粗黑数字 */
#linxi ol {
    list-style: decimal;
    padding-left: 20px;
    margin: 20px 0;
    color: #D32F2F;
    font-weight: bold;
}

#linxi ul ul {
    list-style-type: circle;
    color: #1976D2;
    margin-top: 8px;
}

#linxi ol ol {
    list-style-type: lower-alpha;
    color: #D32F2F;
}

#linxi li section {
    color: #333;
    font-weight: normal;
}

/* 链接 - 蓝色背景高亮 */
#linxi a {
    color: #111;
    text-decoration: none;
    background-color: rgba(25, 118, 210, 0.2);
    border-bottom: 1px solid #1976D2;
    padding: 0 2px;
    font-weight: bold;
}

/* 加粗 - 红色 */
#linxi strong {
    color: #D32F2F;
    font-weight: 900;
}

/* 斜体 - 蓝色 */
#linxi em {
    font-style: italic;
    color: #1976D2;
    font-weight: bold;
}

/* 加粗斜体 */
#linxi em strong {
    color: #D32F2F;
    font-weight: 900;
}

/* 高亮 - 黄色块 */
#linxi mark {
    background: #FBC02D;
    color: #000;
    padding: 2px 6px;
    font-weight: bold;
}

/* 删除线 - 粗红线 */
#linxi del {
    text-decoration: line-through;
    text-decoration-thickness: 2px;
    text-decoration-color: #D32F2F;
    color: #666;
}

/* 分割线 - 粗黑线 */
#linxi hr {
    margin: 40px 0;
    border: none;
    height: 4px;
    background: #000;
}

/* 
 * 行内代码 - 黄色高亮 (修复重点) 
 * 亮黄背景 + 黑色文字 + 粗体
 */
#linxi p code,
#linxi li code {
    background: #FBC02D;
    /* 包豪斯黄 */
    color: #000;
    /* 纯黑字 */
    padding: 2px 6px;
    margin: 0 4px;
    font-size: 14px;
    font-weight: bold;
    font-family: sans-serif;
    /* 几何感 */
}

/* 图片 - 黑框硬阴影 */
#linxi img {
    display: block;
    margin: 40px auto;
    width: 100%;
    border: 3px solid #111;
    box-shadow: 6px 6px 0 #1976D2;
    /* 蓝色硬阴影 */
}

#linxi figcaption {
    margin-top: 10px;
    text-align: center;
    color: #111;
    font-size: 14px;
    font-weight: bold;
    background: #FBC02D;
    padding: 4px 8px;
    display: inline-block;
}

/* 代码块 - 极简黑 */
#linxi pre code.hljs {
    background: #111;
    color: #f5f5f5; /* 默认亮色文字 */
    padding: 20px;
    border-radius: 0;
    font-family: monospace;
    border: 2px solid #111;
}

/* 语法高亮颜色覆盖 - 确保在黑色背景上可读 */
#linxi pre code.hljs .hljs-keyword,
#linxi pre code.hljs .hljs-selector-tag,
#linxi pre code.hljs .hljs-built_in,
#linxi pre code.hljs .hljs-name,
#linxi pre code.hljs .hljs-tag {
    color: #FBC02D; /* 包豪斯黄 */
}

#linxi pre code.hljs .hljs-string,
#linxi pre code.hljs .hljs-title,
#linxi pre code.hljs .hljs-section,
#linxi pre code.hljs .hljs-attribute,
#linxi pre code.hljs .hljs-literal,
#linxi pre code.hljs .hljs-template-tag,
#linxi pre code.hljs .hljs-template-variable,
#linxi pre code.hljs .hljs-type {
    color: #D32F2F; /* 包豪斯红 */
}

#linxi pre code.hljs .hljs-comment,
#linxi pre code.hljs .hljs-quote {
    color: #888; /* 灰色注释 */
}

#linxi pre code.hljs .hljs-number,
#linxi pre code.hljs .hljs-regexp,
#linxi pre code.hljs .hljs-variable,
#linxi pre code.hljs .hljs-params {
    color: #1976D2; /* 包豪斯蓝 */
}

/* 如果没有语法高亮，设置默认黄色 */
#linxi pre code:not(.hljs) {
    color: #FBC02D;
    background: #111;
    border: 2px solid #111;
}

/* 表格 - 粗线网格 */
#linxi table {
    width: 100%;
    border-collapse: collapse;
    margin: 30px 0;
    border: 2px solid #111;
}

#linxi table tr th {
    background: #1976D2;
    color: #fff;
    border: 1px solid #111;
    padding: 10px;
}

#linxi table tr td {
    border: 1px solid #111;
    padding: 10px;
    color: #333;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
    color: #1976D2;
    font-weight: bold;
}

#linxi .footnotes-sep {
    border-top: 2px solid #111;
    margin-top: 40px;
    padding-top: 20px;
}

#linxi .footnote-num {
    font-weight: 900;
    color: #fff;
    background: #D32F2F;
    padding: 2px 6px;
    margin-right: 6px;
}

#linxi .footnote-item p {
    color: #333;
    font-size: 14px;
}

/* 提示块 - 包豪斯风格 */
#linxi .callout {
    margin: 30px 0;
    padding: 20px;
    background: #f9f9f9;
    border: 2px solid #111;
    box-shadow: 5px 5px 0 #FBC02D;
    border-radius: 0;
}

#linxi .callout-title {
    font-weight: 900;
    margin-bottom: 10px;
    text-transform: uppercase;
    color: #111;
    font-size: 16px;
}

#linxi .callout-icon { margin-right: 8px;
    margin-right: 6px;
}

#linxi .callout-note { 
    border-left: 10px solid #1976D2; 
}

#linxi .callout-tip { 
    border-left: 10px solid #FBC02D; 
}

#linxi .callout-important { 
    border-left: 10px solid #1976D2; 
}

#linxi .callout-warning { 
    border-left: 10px solid #FBC02D; 
}

#linxi .callout-caution { 
    border-left: 10px solid #D32F2F; 
}

/* Imageflow CSS */
#linxi .imageflow-layer1 {
  margin-top: 1em;
  margin-bottom: 0.5em;
  /* white-space: normal; */
  border: 0px none;
  padding: 0px;
  overflow: hidden;
}

#linxi .imageflow-layer2 {
  white-space: nowrap;
  width: 100%;
  overflow-x: scroll;
}

#linxi .imageflow-layer3 {
  display: inline-block;
  word-wrap: break-word;
  white-space: normal;
  vertical-align: top;
  width: 80%;
  margin-right: 10px;
  flex-shrink: 0;
}

#linxi .imageflow-img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 300px;
  object-fit: contain;
  border-radius: 4px;
}

#linxi .imageflow-caption {
  text-align: center;
  margin-top: 0px;
  padding-top: 0px;
  color: #888;
}
`;
