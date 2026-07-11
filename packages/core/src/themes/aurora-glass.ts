export const auroraGlassTheme = `/* 极光玻璃风格 */
#linxi {
  padding: 5px 20px;
  max-width: 677px;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  color: #333;
  /* 背景透明，兼容微信深色模式 */
  background-color: transparent;
  word-break: break-word;
}

/* 段落 - 增加呼吸感 */
#linxi p {
  margin-top: 22px;
  margin-bottom: 22px;
  line-height: 1.9;
  letter-spacing: 0.6px;
  text-align: justify;
  color: #444;
  font-size: 16px;
}

/* 
 * 一级标题 - 渐变流光文字
 * 使用 background-clip 实现文字渐变
 */
#linxi h1 {
  margin-top: 60px;
  margin-bottom: 50px;
  text-align: center;
}

#linxi h1 .content {
  font-size: 26px;
  font-weight: 800;
  display: inline-block;
  /* 核心渐变色：蓝 -> 紫 -> 粉 */
  background-image: linear-gradient(135deg, #4158D0 0%, #C850C0 46%, #FFCC70 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  /* 文字透明，透出背景 */
  line-height: 1.4;
  padding-bottom: 10px;
  /* 底部加一条极细的渐变线 */
  border-bottom: 2px solid #eee;
  border-image: linear-gradient(135deg, #4158D0 0%, #C850C0 100%) 1;
}

#linxi h1 .prefix,
#linxi h1 .suffix {
  display: none;
}

/* 
 * 二级标题 - 悬浮渐变按钮
 * 看起来像一个精致的 APP 图标或按钮
 */
#linxi h2 {
  margin-top: 60px;
  margin-bottom: 30px;
  text-align: left;
}

#linxi h2 .content {
  display: inline-block;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  /* 白字 */
  /* 同样的极光渐变背景 */
  background-image: linear-gradient(90deg, #4158D0 0%, #C850C0 100%);
  padding: 8px 18px;
  border-radius: 20px 20px 20px 4px;
  /* 不对称圆角，更灵动 */
  box-shadow: 0 8px 16px rgba(200, 80, 192, 0.3);
  /* 彩色弥散投影 */
  line-height: 1.2;
}

#linxi h2 .prefix,
#linxi h2 .suffix {
  display: none;
}

/* 
 * 三级标题 - 渐变下划线
 */
#linxi h3 {
  margin-top: 35px;
  margin-bottom: 15px;
}

#linxi h3 .content {
  font-size: 17px;
  font-weight: 700;
  color: #333;
  display: inline-block;
  position: relative;
  /* 使用 background 模拟只有一半高度的下划线 */
  background: linear-gradient(90deg, rgba(65, 88, 208, 0.2) 0%, rgba(200, 80, 192, 0.2) 100%);
  background-size: 100% 40%;
  /* 宽度100%，高度40% */
  background-repeat: no-repeat;
  background-position: 0 90%;
  /* 位于底部 */
  padding: 0 4px;
}

#linxi h3 .prefix,
#linxi h3 .suffix {
  display: none;
}

/* 
 * 四级标题 - 极简圆点
 */
#linxi h4 {
  margin-top: 24px;
  margin-bottom: 12px;
  text-align: left;
}

#linxi h4 .content {
  display: inline-block;
  font-size: 16px;
  font-weight: 700;
  color: #4158D0;
  background-color: #f0f2ff;
  padding: 4px 12px;
  border-radius: 12px;
  line-height: 1.4;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
  display: none;
}

/* 
 * 列表 - 炫彩圆点
 */
#linxi ul {
  list-style-type: disc;
  padding-left: 20px;
  margin: 20px 0;
  color: #C850C0;
  /* 列表符号粉紫色 */
}

#linxi ul li {
  margin-bottom: 10px;
  line-height: 1.8;
}

#linxi li section {
  color: #444;
  /* 正文深灰 */
  font-size: 16px;
}

/* 有序列表 - 渐变色数字 (通过颜色模拟) */
#linxi ol {
  list-style-type: decimal;
  padding-left: 20px;
  margin: 20px 0;
  color: #4158D0;
  /* 数字深蓝 */
  font-weight: bold;
}

#linxi ul ul {
  list-style-type: circle;
  color: #4158D0;
  margin-top: 8px;
}

#linxi ol ol {
  list-style-type: lower-roman;
  color: #C850C0;
}

#linxi ol li {
  margin-bottom: 10px;
  line-height: 1.8;
}

#linxi ol li section {
  color: #444;
  font-weight: normal;
  font-size: 16px;
}

/* 
 * 引用 - 磨砂玻璃卡片
 * 白底 + 柔和彩色投影 + 细微边框
 */
#linxi .multiquote-1,
#linxi .multiquote-2,
#linxi .multiquote-3 {
  margin: 36px 0;
  padding: 24px;
  background-color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.8);
  /* 关键：双重投影，一层白光，一层彩光 */
  box-shadow: -4px -4px 10px rgba(255, 255, 255, 0.8), 4px 4px 20px rgba(65, 88, 208, 0.1);
  border-radius: 16px;
  /* 顶部渐变装饰条 */
  border-top: 4px solid #C850C0;
  overflow: visible !important;
}

#linxi .multiquote-1 p,
#linxi .multiquote-2 p,
#linxi .multiquote-3 p {
  margin: 0;
  color: #555;
  font-size: 15px;
  line-height: 1.8;
}

/* 链接 - 渐变虚线 */
#linxi a {
  color: #C850C0;
  text-decoration: none;
  border-bottom: 1px dashed #C850C0;
  font-weight: 600;
  padding-bottom: 1px;
}

/* 
 * 加粗 - 渐变文字
 * 与 H1 呼应，非常高级
 */
#linxi strong {
  font-weight: 700;
  background-image: linear-gradient(135deg, #4158D0 0%, #C850C0 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  /* 文字透明，显示渐变 */
  /* 兼容性回退：如果不支持渐变文字，会显示上面的 color (这里设为 transparent 需注意) */
  /* 为了兼容，我们可以设一个 color fallback，但在 CSS 中很难覆盖 transparent */
  /* 微信环境完全支持 background-clip: text */
  margin: 0 1px;
}

/* 斜体 */
#linxi em {
  color: #C850C0;
  font-style: italic;
}

#linxi em strong {
  color: #C850C0;
}

/* 高亮 - 渐变背景 */
#linxi mark {
    background: linear-gradient(135deg, rgba(65, 88, 208, 0.15), rgba(200, 80, 192, 0.15));
    color: #4158D0;
    padding: 2px 4px;
    border-radius: 3px;
}

/* 删除线 - 渐变色 */
#linxi del {
    text-decoration: line-through;
    color: #999;
    text-decoration-color: #C850C0;
}

/* 分隔线 - 渐变光束 */
#linxi hr {
  margin: 60px auto;
  border: 0;
  height: 2px;
  background-image: linear-gradient(90deg, rgba(247, 249, 252, 0) 0%, #C850C0 50%, rgba(247, 249, 252, 0) 100%);
  width: 80%;
}

/* 图片 - 悬浮投影 */
#linxi img {
  display: block;
  margin: 40px auto;
  width: 100%;
  border-radius: 12px;
  /* 柔和的彩色投影 */
  box-shadow: 0 15px 35px rgba(65, 88, 208, 0.12);
}

/* 行内代码 - 气泡风格 */
#linxi p code,
#linxi li code {
  color: #4158D0;
  background: #f0f2ff;
  border: 1px solid rgba(65, 88, 208, 0.1);
  padding: 3px 6px;
  margin: 0 4px;
  border-radius: 6px;
  font-size: 14px;
  font-family: sans-serif;
}

/* 代码块 - 极简深色圆角 */
/* 代码块 - 注意：不要设置 color，让语法高亮主题控制文字颜色 */
#linxi pre code.hljs {
  display: block;
  padding: 20px;
  background: #282c34;
  /* 经典的 Atom One Dark */
  color: #abb2bf;
  /* 默认文字颜色 */
  font-size: 13px;
  line-height: 1.6;
  border-radius: 12px;
  font-family: sans-serif;
  overflow-x: auto;
  white-space: pre;
  min-width: max-content;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

/* 优化深色背景下的语法高亮颜色 */
#linxi pre code.hljs .hljs-comment,
#linxi pre code.hljs .hljs-quote {
  color: #5c6370;
}

#linxi pre code.hljs .hljs-keyword,
#linxi pre code.hljs .hljs-selector-tag {
  color: #c678dd;
  font-weight: bold;
}

#linxi pre code.hljs .hljs-string,
#linxi pre code.hljs .hljs-doctag {
  color: #98c379;
}

#linxi pre code.hljs .hljs-number,
#linxi pre code.hljs .hljs-literal {
  color: #d19a66;
}

#linxi pre code.hljs .hljs-title,
#linxi pre code.hljs .hljs-section {
  color: #61afef;
  font-weight: bold;
}

#linxi pre code.hljs .hljs-built_in,
#linxi pre code.hljs .hljs-builtin-name {
  color: #e06c75;
}

/* 如果没有语法高亮，设置默认灰色 */
#linxi pre code:not(.hljs) {
  color: #abb2bf;
  background: #282c34;
}

/* 表格 - 清新风格 */
#linxi table {
  width: 100%;
  border-collapse: collapse;
  margin: 40px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
  border: 1px solid #f0f0f0;
}

#linxi table tr th {
  background: #f4f6f9;
  color: #4158D0;
  font-weight: 700;
  border: 1px solid #f0f0f0;
  padding: 12px 10px;
  text-align: left;
}

#linxi table tr td {
  border: 1px solid #f0f0f0;
  padding: 12px 10px;
  color: #555;
  background: #fff;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
  color: #4158D0;
}

#linxi .footnotes-sep {
  border-top: 1px solid #eee;
  padding-top: 20px;
  margin-top: 60px;
  font-size: 12px;
  color: #ccc;
  text-align: center;
}

#linxi .footnote-num {
  font-weight: bold;
  color: #fff;
  background: #C850C0;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  display: inline-block;
  text-align: center;
  line-height: 16px;
  font-size: 11px;
  margin-right: 4px;
}

#linxi .footnote-item p {
  color: #999;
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

/* 提示块 - 极光玻璃风格 */
#linxi .callout {
  margin: 30px 0;
  padding: 20px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 20px rgba(65, 88, 208, 0.1);
}

#linxi .callout-title {
  font-weight: 700;
  margin-bottom: 10px;
  background: linear-gradient(135deg, #4158D0, #C850C0);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: 16px;
}

#linxi .callout-icon { margin-right: 8px;
  margin-right: 6px;
}

#linxi .callout-note {
  border-left: 4px solid #6366f1;
}

#linxi .callout-tip {
  border-left: 4px solid #C850C0;
}

#linxi .callout-important {
  border-left: 4px solid #4158D0;
}

#linxi .callout-warning {
  border-left: 4px solid #FFCC70;
}

#linxi .callout-caution {
  border-left: 4px solid #ef4444;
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
