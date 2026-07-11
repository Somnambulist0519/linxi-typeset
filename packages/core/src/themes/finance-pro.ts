export const financeProTheme = `/* 金融专业风格 - 深沉藏蓝、权威可信 */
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
  margin: 50px 0 30px;
  text-align: center;
}

#linxi h1 .content {
  display: inline-block;
  font-size: 24px;
  font-weight: bold;
  color: #1E3A5F;
  padding-bottom: 14px;
  border-bottom: 3px solid #1E3A5F;
  letter-spacing: 2px;
}

#linxi h1 .prefix,
#linxi h1 .suffix {
  display: none;
}

/* 二级标题 */
#linxi h2 {
  margin: 40px 0 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #D6E0EC;
}

#linxi h2 .content {
  display: inline-block;
  font-size: 20px;
  font-weight: bold;
  color: #1a365d;
  padding-left: 12px;
  border-left: 5px solid #1E3A5F;
  line-height: 1.3;
}

#linxi h2 .prefix,
#linxi h2 .suffix {
  display: none;
}

/* 三级标题 */
#linxi h3 {
  margin: 32px 0 16px;
}

#linxi h3 .content {
  display: inline-block;
  font-size: 18px;
  font-weight: bold;
  color: #1E3A5F;
  line-height: 1.3;
}

#linxi h3 .prefix,
#linxi h3 .suffix {
  display: none;
}

/* 四级标题 */
#linxi h4 {
  margin: 24px 0 12px;
}

#linxi h4 .content {
  display: inline-block;
  font-size: 16px;
  font-weight: bold;
  color: #2C5282;
  line-height: 1.4;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
  display: none;
}

/* 引用 */
#linxi .multiquote-1 {
  margin: 22px 0;
  padding: 16px 20px;
  background: #F0F4F8;
  border-left: 4px solid #1E3A5F;
  border-radius: 2px;
}

#linxi .multiquote-1 p {
  margin: 0;
  color: #2D3748;
  font-size: 15px;
  line-height: 1.7;
}

#linxi .multiquote-2 {
  margin: 20px 0;
  padding: 14px 18px;
  background: #F4F7FA;
  border-left: 3px solid #2C5282;
  border-radius: 2px;
}

#linxi .multiquote-2 p {
  margin: 0;
  color: #333;
  font-size: 15px;
  line-height: 1.7;
}

#linxi .multiquote-3 {
  margin: 18px 0;
  padding: 12px 16px;
  background: #F8FAFC;
  border-left: 2px solid #6B8FB5;
  border-radius: 2px;
}

#linxi .multiquote-3 p {
  margin: 0;
  color: #555;
  font-size: 14px;
  line-height: 1.7;
}

/* 列表 */
#linxi ul {
  list-style-type: disc;
  padding-left: 24px;
  margin: 18px 0;
  color: #1E3A5F;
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
  margin: 18px 0;
  color: #1E3A5F;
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
  color: #2C5282;
  margin-top: 6px;
}

#linxi ol ol {
  list-style-type: lower-alpha;
  color: #2C5282;
}

/* 链接 */
#linxi a {
  color: #1E3A5F;
  text-decoration: none;
  border-bottom: 1px solid #1E3A5F;
  font-weight: 600;
}

/* 加粗 */
#linxi strong {
  color: #000;
  font-weight: bold;
}

/* 斜体 */
#linxi em {
  color: #333;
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
  margin: 32px 0;
  border: none;
  height: 1px;
  background: #D6E0EC;
}

/* 行内代码 */
#linxi p code,
#linxi li code {
  color: #1a365d;
  background: #F0F4F8;
  border: 1px solid #D6E0EC;
  padding: 2px 6px;
  margin: 0 2px;
  border-radius: 3px;
  font-size: 14px;
  font-family: "SF Mono", "Consolas", "Monaco", "Menlo", monospace;
}

/* 代码块 */
#linxi pre code.hljs {
  display: block;
  padding: 16px;
  background: #1E3A5F;
  font-size: 13px;
  line-height: 1.6;
  border-radius: 4px;
  font-family: "SF Mono", "Consolas", "Monaco", "Menlo", monospace;
  overflow-x: auto;
  white-space: pre;
  min-width: max-content;
}

/* 语法高亮 - 深色背景配浅色文字 */
#linxi .hljs-comment,
#linxi .hljs-quote {
  color: #8B9DC3;
  font-style: italic;
}

#linxi .hljs-keyword,
#linxi .hljs-selector-tag,
#linxi .hljs-subst {
  color: #7CC7FF;
  font-weight: bold;
}

#linxi .hljs-number,
#linxi .hljs-literal,
#linxi .hljs-variable,
#linxi .hljs-template-variable {
  color: #FFD580;
}

#linxi .hljs-string,
#linxi .hljs-doctag {
  color: #98E0A0;
}

#linxi .hljs-title,
#linxi .hljs-section,
#linxi .hljs-selector-id {
  color: #82AAFF;
  font-weight: bold;
}

#linxi .hljs-type,
#linxi .hljs-class .hljs-title {
  color: #C792EA;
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
  color: #82AAFF;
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
  color: #E2E8F0;
  background: #1E3A5F;
}

/* 图片 */
#linxi img {
  display: block;
  margin: 20px auto;
  max-width: 100%;
  border-radius: 4px;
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
  margin: 22px 0;
  font-size: 14px;
}

#linxi table tr th {
  background: #1E3A5F;
  color: #fff;
  border: 1px solid #1E3A5F;
  padding: 10px 12px;
  font-weight: bold;
  text-align: left;
}

#linxi table tr td {
  border: 1px solid #D6E0EC;
  padding: 10px 12px;
  color: #1a1a1a;
}

#linxi table tr:nth-child(even) td {
  background-color: #F0F4F8;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
  color: #1E3A5F;
  font-weight: bold;
}

#linxi .footnotes-sep {
  border-top: 1px solid #D6E0EC;
  padding-top: 20px;
  margin-top: 40px;
}

#linxi .footnote-num {
  font-weight: bold;
  color: #1E3A5F;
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
  background: #F0F4F8;
  border: 1px solid #D6E0EC;
  border-left: 4px solid #1E3A5F;
  border-radius: 4px;
}

#linxi .callout-title {
  font-weight: bold;
  margin-bottom: 8px;
  color: #1E3A5F;
  font-size: 15px;
}

#linxi .callout-icon {
  margin-right: 6px;
}

#linxi .callout-note {
  border-left-color: #2C5282;
  background: #EBF2FA;
}

#linxi .callout-tip {
  border-left-color: #059669;
  background: #ECFDF5;
}

#linxi .callout-important {
  border-left-color: #6B46C1;
  background: #F5F0FF;
}

#linxi .callout-warning {
  border-left-color: #D97706;
  background: #FFFBEB;
}

#linxi .callout-caution {
  border-left-color: #DC2626;
  background: #FEF2F2;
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
