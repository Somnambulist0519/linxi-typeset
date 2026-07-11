export const eduNoteTheme = `/* 教育笔记风格 - 彩色高亮、学习笔记、活泼有序 */
#linxi {
  padding: 5px 22px;
  max-width: 677px;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Roboto, Helvetica, Arial, sans-serif;
  color: #1a1a1a;
  background-color: transparent;
  word-break: break-word;
}

/* 段落 */
#linxi p {
  margin: 18px 0;
  line-height: 1.8;
  text-align: justify;
  color: #1a1a1a;
  font-size: 16px;
}

/* 一级标题 */
#linxi h1 {
  margin: 48px 0 28px;
  text-align: center;
}

#linxi h1 .content {
  display: inline-block;
  font-size: 24px;
  font-weight: bold;
  color: #000;
  padding: 8px 20px;
  background: #FFF3CD;
  border-radius: 6px;
  letter-spacing: 1px;
}

#linxi h1 .prefix,
#linxi h1 .suffix {
  display: none;
}

/* 二级标题 */
#linxi h2 {
  margin: 36px 0 18px;
}

#linxi h2 .content {
  display: inline-block;
  font-size: 20px;
  font-weight: bold;
  color: #000;
  padding: 6px 14px;
  background: #D1ECF1;
  border-left: 5px solid #0C7B93;
  border-radius: 4px;
  line-height: 1.3;
}

#linxi h2 .prefix,
#linxi h2 .suffix {
  display: none;
}

/* 三级标题 */
#linxi h3 {
  margin: 28px 0 14px;
}

#linxi h3 .content {
  display: inline-block;
  font-size: 18px;
  font-weight: bold;
  color: #000;
  padding: 4px 12px;
  background: #D4EDDA;
  border-left: 4px solid #059669;
  border-radius: 4px;
  line-height: 1.3;
}

#linxi h3 .prefix,
#linxi h3 .suffix {
  display: none;
}

/* 四级标题 */
#linxi h4 {
  margin: 22px 0 10px;
}

#linxi h4 .content {
  display: inline-block;
  font-size: 16px;
  font-weight: bold;
  color: #000;
  padding: 3px 10px;
  background: #FDE2E4;
  border-left: 4px solid #D6336C;
  border-radius: 4px;
  line-height: 1.4;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
  display: none;
}

/* 引用 - 黄色高亮笔记 */
#linxi .multiquote-1 {
  margin: 22px 0;
  padding: 16px 20px;
  background: #FFF3CD;
  border-left: 5px solid #FFC107;
  border-radius: 6px;
}

#linxi .multiquote-1 p {
  margin: 0;
  color: #1a1a1a;
  font-size: 15px;
  line-height: 1.7;
}

/* 绿色高亮笔记 */
#linxi .multiquote-2 {
  margin: 20px 0;
  padding: 14px 18px;
  background: #D4EDDA;
  border-left: 4px solid #059669;
  border-radius: 6px;
}

#linxi .multiquote-2 p {
  margin: 0;
  color: #1a1a1a;
  font-size: 15px;
  line-height: 1.7;
}

/* 蓝色高亮笔记 */
#linxi .multiquote-3 {
  margin: 18px 0;
  padding: 12px 16px;
  background: #D1ECF1;
  border-left: 3px solid #0C7B93;
  border-radius: 6px;
}

#linxi .multiquote-3 p {
  margin: 0;
  color: #1a1a1a;
  font-size: 14px;
  line-height: 1.7;
}

/* 列表 */
#linxi ul {
  list-style-type: disc;
  padding-left: 24px;
  margin: 16px 0;
  color: #0C7B93;
}

#linxi ul li {
  margin-bottom: 6px;
  line-height: 1.7;
}

#linxi li section {
  color: #1a1a1a;
  font-size: 16px;
}

#linxi ol {
  list-style-type: decimal;
  padding-left: 24px;
  margin: 16px 0;
  color: #D6336C;
  font-weight: bold;
}

#linxi ol li {
  margin-bottom: 6px;
  line-height: 1.7;
}

#linxi ol li section {
  color: #1a1a1a;
  font-weight: normal;
  font-size: 16px;
}

#linxi ul ul {
  list-style-type: circle;
  color: #059669;
  margin-top: 6px;
}

#linxi ol ol {
  list-style-type: lower-alpha;
  color: #059669;
}

/* 链接 */
#linxi a {
  color: #0C7B93;
  text-decoration: none;
  border-bottom: 2px solid #0C7B93;
  font-weight: 600;
}

/* 加粗 */
#linxi strong {
  color: #000;
  font-weight: bold;
  background: rgba(255, 243, 205, 0.6);
  padding: 1px 3px;
  border-radius: 2px;
}

/* 斜体 */
#linxi em {
  color: #D6336C;
  font-style: italic;
}

#linxi em strong {
  color: #000;
  font-weight: bold;
}

/* 高亮 */
#linxi mark {
  background: #FFF3CD;
  color: #000;
  padding: 2px 4px;
  border-radius: 2px;
}

/* 删除线 */
#linxi del {
  text-decoration: line-through;
  color: #999;
}

/* 分隔线 */
#linxi hr {
  margin: 30px 0;
  border: none;
  height: 3px;
  background: linear-gradient(to right, #FFF3CD, #D4EDDA, #D1ECF1);
  border-radius: 2px;
}

/* 行内代码 */
#linxi p code,
#linxi li code {
  color: #D6336C;
  background: #FDE2E4;
  border: 1px solid #F8C8CD;
  padding: 2px 6px;
  margin: 0 2px;
  border-radius: 4px;
  font-size: 14px;
  font-family: "JetBrains Mono", "Fira Code", "SF Mono", "Consolas", "Monaco", monospace;
}

/* 代码块 */
#linxi pre code.hljs {
  display: block;
  padding: 16px;
  background: #2D2D2D;
  font-size: 13px;
  line-height: 1.6;
  border-radius: 6px;
  font-family: "JetBrains Mono", "Fira Code", "SF Mono", "Consolas", "Monaco", monospace;
  overflow-x: auto;
  white-space: pre;
  min-width: max-content;
}

/* 语法高亮 - 深色背景、多彩文字 */
#linxi .hljs-comment,
#linxi .hljs-quote {
  color: #9CA3AF;
  font-style: italic;
}

#linxi .hljs-keyword,
#linxi .hljs-selector-tag,
#linxi .hljs-subst {
  color: #F472B6;
  font-weight: bold;
}

#linxi .hljs-number,
#linxi .hljs-literal,
#linxi .hljs-variable,
#linxi .hljs-template-variable {
  color: #FBBF24;
}

#linxi .hljs-string,
#linxi .hljs-doctag {
  color: #86EFAC;
}

#linxi .hljs-title,
#linxi .hljs-section,
#linxi .hljs-selector-id {
  color: #60A5FA;
  font-weight: bold;
}

#linxi .hljs-type,
#linxi .hljs-class .hljs-title {
  color: #C084FC;
  font-weight: bold;
}

#linxi .hljs-tag,
#linxi .hljs-name,
#linxi .hljs-attribute {
  color: #67E8F9;
}

#linxi .hljs-regexp,
#linxi .hljs-link {
  color: #86EFAC;
}

#linxi .hljs-symbol,
#linxi .hljs-bullet {
  color: #FCD34D;
}

#linxi .hljs-built_in,
#linxi .hljs-builtin-name {
  color: #60A5FA;
}

#linxi .hljs-meta {
  color: #9CA3AF;
}

#linxi .hljs-deletion {
  color: #FCA5A5;
}

#linxi .hljs-addition {
  color: #86EFAC;
}

#linxi .hljs-emphasis {
  font-style: italic;
}

#linxi .hljs-strong {
  font-weight: bold;
}

/* 如果没有语法高亮 */
#linxi pre code:not(.hljs) {
  color: #E5E7EB;
  background: #2D2D2D;
}

/* 图片 */
#linxi img {
  display: block;
  margin: 20px auto;
  max-width: 100%;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

#linxi figure {
  margin: 20px 0;
  text-align: center;
}

#linxi figcaption {
  margin-top: 8px;
  color: #999;
  font-size: 14px;
}

/* 表格 */
#linxi table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  font-size: 14px;
  border-radius: 6px;
  overflow: hidden;
}

#linxi table tr th {
  background: #D1ECF1;
  color: #0C7B93;
  border: 1px solid #B8DDE5;
  padding: 10px 12px;
  font-weight: bold;
  text-align: left;
}

#linxi table tr td {
  border: 1px solid #E2E8F0;
  padding: 10px 12px;
  color: #1a1a1a;
}

#linxi table tr:nth-child(even) td {
  background-color: #FFF9E6;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
  color: #D6336C;
  font-weight: bold;
}

#linxi .footnotes-sep {
  border-top: 2px dashed #D1ECF1;
  padding-top: 20px;
  margin-top: 40px;
}

#linxi .footnote-num {
  font-weight: bold;
  color: #D6336C;
  margin-right: 4px;
}

#linxi .footnote-item p {
  color: #666;
  font-size: 14px;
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
  margin: 22px 0;
  padding: 16px 20px;
  background: #FFF9E6;
  border: 1px solid #FFE082;
  border-left: 5px solid #FFC107;
  border-radius: 6px;
}

#linxi .callout-title {
  font-weight: bold;
  margin-bottom: 8px;
  color: #000;
  font-size: 15px;
}

#linxi .callout-icon {
  margin-right: 6px;
}

#linxi .callout-note {
  border-left-color: #0C7B93;
  background: #D1ECF1;
}

#linxi .callout-tip {
  border-left-color: #059669;
  background: #D4EDDA;
}

#linxi .callout-important {
  border-left-color: #D6336C;
  background: #FDE2E4;
}

#linxi .callout-warning {
  border-left-color: #FFC107;
  background: #FFF3CD;
}

#linxi .callout-caution {
  border-left-color: #DC2626;
  background: #FDECEA;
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
  border-radius: 6px;
}

#linxi .imageflow-caption {
  text-align: center;
  margin-top: 0px;
  padding-top: 0px;
  color: #888;
}
`;
