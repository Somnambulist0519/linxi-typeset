export const financeGoldTheme = `/* 金融金韵风格 - 精致金色点缀、优雅衬线标题 */
#linxi {
  padding: 5px 22px;
  max-width: 677px;
  margin: 0 auto;
  font-family: "Georgia", "Songti SC", "SimSun", "STSong", serif;
  color: #1a1a1a;
  background-color: transparent;
  word-break: break-word;
}

/* 段落 */
#linxi p {
  margin: 20px 0;
  line-height: 1.9;
  text-align: justify;
  color: #1a1a1a;
  font-size: 16px;
  letter-spacing: 0.3px;
}

/* 一级标题 */
#linxi h1 {
  margin: 56px 0 36px;
  text-align: center;
}

#linxi h1 .content {
  display: inline-block;
  font-size: 25px;
  font-weight: bold;
  color: #000;
  padding-bottom: 16px;
  border-bottom: 2px solid #B8860B;
  letter-spacing: 2px;
}

#linxi h1 .prefix,
#linxi h1 .suffix {
  display: none;
}

/* 二级标题 */
#linxi h2 {
  margin: 44px 0 22px;
  text-align: center;
}

#linxi h2 .content {
  display: inline-block;
  font-size: 20px;
  font-weight: normal;
  color: #B8860B;
  border-top: 1px solid #B8860B;
  border-bottom: 1px solid #B8860B;
  padding: 10px 28px;
  letter-spacing: 1px;
}

#linxi h2 .prefix,
#linxi h2 .suffix {
  display: none;
}

/* 三级标题 */
#linxi h3 {
  margin: 36px 0 18px;
}

#linxi h3 .content {
  display: inline-block;
  font-size: 18px;
  font-weight: bold;
  color: #000;
  border-bottom: 1px solid #DAA520;
  padding-bottom: 6px;
  letter-spacing: 0.5px;
}

#linxi h3 .prefix,
#linxi h3 .suffix {
  display: none;
}

/* 四级标题 */
#linxi h4 {
  margin: 28px 0 14px;
}

#linxi h4 .content {
  display: inline-block;
  font-size: 16px;
  font-weight: bold;
  color: #B8860B;
  line-height: 1.4;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
  display: none;
}

/* 引用 */
#linxi .multiquote-1 {
  margin: 28px 0;
  padding: 20px 24px;
  background: #FFFEF7;
  border-left: 4px solid #B8860B;
  border-radius: 2px;
}

#linxi .multiquote-1 p {
  margin: 0;
  color: #333;
  font-size: 15px;
  line-height: 1.8;
  font-style: italic;
  font-family: "Georgia", serif;
}

#linxi .multiquote-2 {
  margin: 26px 0;
  padding: 18px 22px;
  background: #FFFDF5;
  border-left: 3px solid #DAA520;
  border-radius: 2px;
}

#linxi .multiquote-2 p {
  margin: 0;
  color: #444;
  font-size: 15px;
  line-height: 1.8;
  font-style: italic;
  font-family: "Georgia", serif;
}

#linxi .multiquote-3 {
  margin: 24px 0;
  padding: 16px 20px;
  background: #FFFCF0;
  border-left: 2px solid #D4A017;
  border-radius: 2px;
}

#linxi .multiquote-3 p {
  margin: 0;
  color: #555;
  font-size: 14px;
  line-height: 1.8;
  font-style: italic;
  font-family: "Georgia", serif;
}

/* 列表 */
#linxi ul {
  list-style-type: square;
  padding-left: 22px;
  margin: 20px 0;
  color: #B8860B;
}

#linxi ul li {
  margin-bottom: 8px;
  line-height: 1.7;
}

#linxi li section {
  color: #1a1a1a;
  font-size: 16px;
}

#linxi ol {
  list-style-type: decimal;
  padding-left: 22px;
  margin: 20px 0;
  color: #B8860B;
  font-weight: bold;
}

#linxi ol li {
  margin-bottom: 8px;
  line-height: 1.7;
}

#linxi ol li section {
  color: #1a1a1a;
  font-weight: normal;
  font-size: 16px;
}

#linxi ul ul {
  list-style-type: circle;
  color: #DAA520;
  margin-top: 8px;
}

#linxi ol ol {
  list-style-type: lower-roman;
  color: #DAA520;
}

/* 链接 */
#linxi a {
  color: #000;
  text-decoration: none;
  border-bottom: 1px solid #B8860B;
  font-weight: 600;
}

/* 加粗 */
#linxi strong {
  color: #000;
  font-weight: bold;
  border-bottom: 1px solid #DAA520;
  padding-bottom: 1px;
}

/* 斜体 */
#linxi em {
  color: #B8860B;
  font-style: italic;
}

#linxi em strong {
  color: #000;
  font-weight: bold;
}

/* 高亮 */
#linxi mark {
  background: rgba(218, 165, 32, 0.15);
  color: #000;
  padding: 2px 6px;
  border-bottom: 1px solid rgba(218, 165, 32, 0.4);
  border-radius: 2px;
}

/* 删除线 */
#linxi del {
  text-decoration: line-through;
  color: #999;
  text-decoration-color: #B8860B;
}

/* 分隔线 */
#linxi hr {
  margin: 40px auto;
  border: none;
  height: 1px;
  background: #B8860B;
  width: 60px;
}

/* 行内代码 */
#linxi p code,
#linxi li code {
  color: #B8860B;
  background: rgba(184, 134, 11, 0.06);
  border: 1px solid rgba(184, 134, 11, 0.2);
  padding: 2px 6px;
  margin: 0 2px;
  border-radius: 2px;
  font-size: 14px;
  font-family: "Consolas", "Monaco", "Menlo", monospace;
}

/* 代码块 */
#linxi pre code.hljs {
  display: block;
  padding: 18px;
  background: #1a1a2e;
  font-size: 13px;
  line-height: 1.6;
  border-radius: 4px;
  border: 1px solid #B8860B;
  font-family: "Consolas", "Monaco", "Menlo", monospace;
  overflow-x: auto;
  white-space: pre;
  min-width: max-content;
}

/* 语法高亮 - 深色背景配金色系文字 */
#linxi .hljs-comment,
#linxi .hljs-quote {
  color: #6B7B8D;
  font-style: italic;
}

#linxi .hljs-keyword,
#linxi .hljs-selector-tag,
#linxi .hljs-subst {
  color: #DAA520;
  font-weight: bold;
}

#linxi .hljs-number,
#linxi .hljs-literal,
#linxi .hljs-variable,
#linxi .hljs-template-variable {
  color: #F0C040;
}

#linxi .hljs-string,
#linxi .hljs-doctag {
  color: #98E0A0;
}

#linxi .hljs-title,
#linxi .hljs-section,
#linxi .hljs-selector-id {
  color: #FFD700;
  font-weight: bold;
}

#linxi .hljs-type,
#linxi .hljs-class .hljs-title {
  color: #C9A96E;
  font-weight: bold;
}

#linxi .hljs-tag,
#linxi .hljs-name,
#linxi .hljs-attribute {
  color: #89DDFF;
}

#linxi .hljs-regexp,
#linxi .hljs-link {
  color: #98E0A0;
}

#linxi .hljs-symbol,
#linxi .hljs-bullet {
  color: #FFAB70;
}

#linxi .hljs-built_in,
#linxi .hljs-builtin-name {
  color: #FFD700;
}

#linxi .hljs-meta {
  color: #8B9DC3;
}

#linxi .hljs-deletion {
  color: #FF6B6B;
}

#linxi .hljs-addition {
  color: #98E0A0;
}

#linxi .hljs-emphasis {
  font-style: italic;
}

#linxi .hljs-strong {
  font-weight: bold;
}

/* 如果没有语法高亮 */
#linxi pre code:not(.hljs) {
  color: #DAA520;
  background: #1a1a2e;
}

/* 图片 */
#linxi img {
  display: block;
  margin: 24px auto;
  max-width: 100%;
  border-radius: 2px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

#linxi figure {
  margin: 24px 0;
  text-align: center;
}

#linxi figcaption {
  margin-top: 10px;
  color: #B8860B;
  font-size: 13px;
  font-style: italic;
  font-family: "Georgia", serif;
}

/* 表格 */
#linxi table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14px;
  border-top: 2px solid #B8860B;
  border-bottom: 2px solid #B8860B;
}

#linxi table tr th {
  color: #B8860B;
  font-weight: normal;
  border-bottom: 1px solid #DAA520;
  padding: 12px 10px;
  text-align: center;
  letter-spacing: 0.5px;
}

#linxi table tr td {
  border-bottom: 1px solid #E8E0D0;
  padding: 12px 10px;
  color: #1a1a1a;
  text-align: center;
}

#linxi table tr:nth-child(even) td {
  background-color: #FFFEF7;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
  color: #B8860B;
  font-weight: bold;
}

#linxi .footnotes-sep {
  border-top: 1px solid #DAA520;
  padding-top: 20px;
  margin-top: 50px;
}

#linxi .footnote-num {
  font-weight: bold;
  color: #B8860B;
  margin-right: 4px;
}

#linxi .footnote-item p {
  color: #777;
  font-size: 13px;
  margin: 4px 0;
}

/* 公式 */
#linxi .block-equation {
  display: block;
  text-align: center;
  margin: 20px 0;
  overflow-x: auto;
}

#linxi .block-equation > svg {
  max-width: 100% !important;
}

#linxi .inline-equation {
  display: inline;
}

#linxi .inline-equation > svg {
  max-width: 100%;
  vertical-align: middle;
}

/* 提示块 */
#linxi .callout {
  margin: 26px 0;
  padding: 18px 22px;
  background: #FFFEF7;
  border: 1px solid rgba(184, 134, 11, 0.3);
  border-left: 4px solid #B8860B;
  border-radius: 2px;
}

#linxi .callout-title {
  font-weight: normal;
  margin-bottom: 10px;
  color: #B8860B;
  font-size: 15px;
  font-family: "Georgia", serif;
  letter-spacing: 1px;
}

#linxi .callout-icon {
  margin-right: 6px;
}

#linxi .callout-note {
  border-left-color: #B8860B;
  background: #FFFEF7;
}

#linxi .callout-tip {
  border-left-color: #059669;
  background: #F0FAF5;
}

#linxi .callout-important {
  border-left-color: #6B46C1;
  background: #F8F5FF;
}

#linxi .callout-warning {
  border-left-color: #D97706;
  background: #FFF8EA;
}

#linxi .callout-caution {
  border-left-color: #DC2626;
  background: #FFF5F5;
}

/* Imageflow CSS */
#linxi .imageflow-layer1 {
  margin-top: 1em;
  margin-bottom: 0.5em;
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
