export const academicPaperTheme = `/* 学术论文风格 */
#linxi {
    padding: 5px 20px;
    max-width: 677px;
    margin: 0 auto;
    /* 混合字体栈：西文Times + 中文宋体 */
    font-family: "Times New Roman", "Songti SC", "SimSun", serif;
    color: #000;
    background-color: transparent;
    /* 透明背景，兼容微信深色模式 */
    word-break: break-word;
}

/* 正文 - 移除首行缩进，改用段间距适应移动端 */
#linxi p {
    margin: 16px 0;
    line-height: 1.7;
    text-align: justify;
    text-indent: 0;
    color: #1a1a1a;
    font-size: 16px;
}

/* 一级标题 - 居中论文题 */
#linxi h1 {
    margin: 40px 0 30px;
    text-align: center;
    line-height: 1.4;
}

#linxi h1 .content {
    font-size: 22px;
    font-weight: bold;
    color: #000;
}

#linxi h1 .prefix,
#linxi h1 .suffix {
    display: none;
}

/* 二级标题 - 章节 Section */
#linxi h2 {
    margin: 30px 0 15px;
    text-align: left;
    border-bottom: 2px solid #000;
    /* 加粗底线 */
    padding-bottom: 8px;
}

#linxi h2 .content {
    font-size: 18px;
    font-weight: bold;
    color: #000;
}

#linxi h2 .prefix,
#linxi h2 .suffix {
    display: none;
}

/* 三级标题 - Subsection */
#linxi h3 {
    margin: 20px 0 10px;
}

#linxi h3 .content {
    font-size: 16px;
    font-weight: bold;
    color: #800000;
    /* 栗色，区分层级 */
}

#linxi h3 .prefix,
#linxi h3 .suffix {
    display: none;
}

/* 四级标题 */
#linxi h4 {
    margin: 15px 0 5px;
}

#linxi h4 .content {
    font-size: 16px;
    font-weight: bold;
    font-style: italic;
    /* 斜体标题 */
    color: #333;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
    display: none;
}

/* 引用 - 简洁边框 */
#linxi .multiquote-1 {
    margin: 20px 0;
    padding: 16px 20px;
    background: #fafafa;
    border: 1px solid #ddd;
    border-left: 4px solid #666;
}

#linxi .multiquote-1 p {
    color: #555;
    font-size: 15px;
    margin: 0;
    line-height: 1.6;
    text-indent: 0;
}

#linxi .multiquote-2 {
    margin: 18px 0 18px 20px;
    padding: 14px 18px;
    background: #fafafa;
    border: 1px solid #ddd;
}

#linxi .multiquote-2 p {
    color: #555;
    font-size: 15px;
    margin: 0;
}

#linxi .multiquote-3 {
    margin: 16px 0 16px 20px;
    padding: 12px 16px;
    background: #fcfcfc;
    border: 1px solid #e0e0e0;
}

#linxi .multiquote-3 p {
    color: #555;
    font-size: 15px;
    margin: 0;
}

/* 列表 */
#linxi ul {
    list-style: disc;
    padding-left: 20px;
    margin: 16px 0;
}

#linxi ul ul {
    list-style-type: square;
    margin-top: 5px;
}

#linxi ol {
    list-style: decimal;
    padding-left: 20px;
    margin: 16px 0;
}

#linxi ol ol {
    list-style-type: lower-alpha;
}

#linxi li section {
    color: #333;
    line-height: 1.6;
}

/* 链接 - 经典深蓝 */
#linxi a {
    color: #000080;
    text-decoration: underline;
}

/* 加粗 */
#linxi strong {
    color: #000;
    font-weight: bold;
}

/* 斜体 */
#linxi em {
    font-style: italic;
    color: #000;
}

/* 加粗斜体 */
#linxi em strong {
    font-weight: bold;
    font-style: italic;
    color: #000;
}

/* 高亮 - 学术标记风格 */
#linxi mark {
    background: #fff3cd;
    color: #000;
    padding: 0 2px;
}

/* 删除线 */
#linxi del {
    text-decoration: line-through;
    color: #666;
    opacity: 0.7;
}

/* 图片 - 简洁无装饰 */
#linxi img {
    display: block;
    margin: 30px auto;
    width: 100%;
    border: 1px solid #ddd;
}

#linxi figcaption {
    margin-top: 8px;
    text-align: center;
    color: #666;
    font-size: 14px;
    font-style: italic;
}

/* 
 * 行内代码 - LaTeX \texttt 风格 (修复重点)
 * 纯黑文字 + 极淡灰底 + 等宽字体
 */
#linxi p code,
#linxi li code {
    color: #000;
    /* 纯黑 */
    background: #f4f4f4;
    /* 极淡灰 */
    border: 1px solid #eee;
    /* 极细边框 */
    padding: 1px 4px;
    margin: 0 2px;
    border-radius: 2px;
    font-size: 14px;
    font-family: "Courier New", Courier, monospace;
    /* 强制等宽 */
}

/* 代码块 - 简单的学术风格 */
/* 注意：不要设置 color，让语法高亮主题控制文字颜色 */
#linxi pre code.hljs {
    background: #f9f9f9;
    border: 1px solid #ccc;
    /* color 由 .hljs 语法高亮主题控制 */
    font-family: "Courier New", monospace;
    font-size: 13px;
    padding: 12px;
    border-radius: 0;
    /* 直角 */
    overflow-x: auto;
    white-space: pre;
  min-width: max-content;
}

/* 如果没有语法高亮，设置默认颜色 */
#linxi pre code:not(.hljs) {
    color: #333;
}

/* 表格 - 经典三线表 */
#linxi table {
    width: 100%;
    border-collapse: collapse;
    margin: 20px 0;
    font-size: 14px;
    border-top: 2px solid #000;
    border-bottom: 2px solid #000;
}

#linxi table tr th {
    border-bottom: 1px solid #000;
    padding: 10px 5px;
    font-weight: bold;
    text-align: center;
    background: #fff;
}

#linxi table tr td {
    padding: 10px 5px;
    border: none;
    text-align: center;
    color: #333;
}

/* 隔行微底色 */
#linxi table tr:nth-child(even) td {
    background-color: #fafafa;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
    color: #000080;
}

#linxi .footnotes-sep {
    border-top: 1px solid #ccc;
    padding-top: 10px;
    margin-top: 40px;
    width: 20%;
    /* 短线 */
}

#linxi .footnote-num {
    font-weight: bold;
    color: #000;
    margin-right: 4px;
    vertical-align: super;
    font-size: 10px;
}

#linxi .footnote-item p {
    color: #666;
    font-size: 12px;
    margin: 4px 0;
}

/* 公式 */
#linxi .block-equation > svg {
    max-width: 100% !important;
}

#linxi .inline-equation > svg {
    max-width: 100%;
    vertical-align: middle;
}

/* 提示块 - 学术风格 */
#linxi .callout {
    margin: 20px 0;
    padding: 16px 20px;
    border: 1px solid #ddd;
    border-radius: 0;
    background: #fafafa;
}

#linxi .callout-title {
    font-weight: bold;
    margin-bottom: 8px;
    font-size: 14px;
    text-transform: uppercase;
    color: #000;
}

#linxi .callout-icon { margin-right: 8px;
    margin-right: 6px;
}

#linxi .callout-note { 
    border-left: 4px solid #666; 
    background: #f5f5f5;
}

#linxi .callout-tip { 
    border-left: 4px solid #555; 
    background: #f5f5f5;
}

#linxi .callout-important { 
    border-left: 4px solid #888; 
    background: #f5f5f5;
}

#linxi .callout-warning { 
    border-left: 4px solid #999; 
    background: #f5f5f5;
}

#linxi .callout-caution { 
    border-left: 4px solid #000; 
    background: #f5f5f5;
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
