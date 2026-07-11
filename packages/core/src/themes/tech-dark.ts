export const techDarkTheme = `/* 科技暗黑风格 - 极简、现代、开发者向 */
#linxi {
  padding: 5px 20px;
  max-width: 677px;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Roboto, Helvetica, Arial, sans-serif;
  color: #333;
  background-color: transparent;
  word-break: break-word;
}

/* 段落 */
#linxi p {
  margin: 16px 0;
  line-height: 1.75;
  text-align: justify;
  color: #333;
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
  color: #0F172A;
  padding: 10px 24px;
  border: 2px solid #1E293B;
  border-radius: 4px;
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
  color: #1E293B;
  padding-left: 12px;
  border-left: 5px solid #1E293B;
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
  color: #334155;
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
  color: #334155;
  line-height: 1.4;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
  display: none;
}

/* 引用 */
#linxi .multiquote-1 {
  margin: 20px 0;
  padding: 16px 20px;
  background: #F1F5F9;
  border-left: 4px solid #334155;
  border-radius: 4px;
}

#linxi .multiquote-1 p {
  margin: 0;
  color: #333;
  font-size: 15px;
  line-height: 1.7;
}

#linxi .multiquote-2 {
  margin: 18px 0;
  padding: 14px 18px;
  background: #F8FAFC;
  border-left: 3px solid #475569;
  border-radius: 4px;
}

#linxi .multiquote-2 p {
  margin: 0;
  color: #555;
  font-size: 15px;
  line-height: 1.7;
}

#linxi .multiquote-3 {
  margin: 16px 0;
  padding: 12px 16px;
  background: #FAFAFA;
  border-left: 2px solid #64748B;
  border-radius: 4px;
}

#linxi .multiquote-3 p {
  margin: 0;
  color: #666;
  font-size: 14px;
  line-height: 1.7;
}

/* 列表 */
#linxi ul {
  list-style-type: disc;
  padding-left: 24px;
  margin: 16px 0;
  color: #475569;
}

#linxi ul li {
  margin-bottom: 6px;
  line-height: 1.7;
}

#linxi li section {
  color: #333;
  font-size: 16px;
}

#linxi ol {
  list-style-type: decimal;
  padding-left: 24px;
  margin: 16px 0;
  color: #1E293B;
  font-weight: bold;
}

#linxi ol li {
  margin-bottom: 6px;
  line-height: 1.7;
}

#linxi ol li section {
  color: #333;
  font-weight: normal;
  font-size: 16px;
}

#linxi ul ul {
  list-style-type: circle;
  color: #64748B;
  margin-top: 6px;
}

#linxi ol ol {
  list-style-type: lower-alpha;
  color: #64748B;
}

/* 链接 */
#linxi a {
  color: #1E293B;
  text-decoration: none;
  border-bottom: 1px solid #475569;
  font-weight: 600;
}

/* 加粗 */
#linxi strong {
  color: #0F172A;
  font-weight: bold;
}

/* 斜体 */
#linxi em {
  color: #334155;
  font-style: italic;
}

#linxi em strong {
  color: #0F172A;
  font-weight: bold;
}

/* 高亮 */
#linxi mark {
  background: #E2E8F0;
  color: #0F172A;
  padding: 2px 4px;
  border-radius: 3px;
}

/* 删除线 */
#linxi del {
  text-decoration: line-through;
  color: #94A3B8;
}

/* 分隔线 */
#linxi hr {
  margin: 30px 0;
  border: none;
  height: 1px;
  background: #CBD5E1;
}

/* 行内代码 */
#linxi p code,
#linxi li code {
  color: #E2E8F0;
  background: #1E293B;
  border: 1px solid #334155;
  padding: 2px 6px;
  margin: 0 2px;
  border-radius: 3px;
  font-size: 14px;
  font-family: "JetBrains Mono", "Fira Code", "SF Mono", "Consolas", "Monaco", "Menlo", monospace;
}

/* 代码块 - 深色背景浅色文字 */
#linxi pre code.hljs {
  display: block;
  padding: 16px;
  background: #1E293B;
  font-size: 13px;
  line-height: 1.6;
  border-radius: 6px;
  border: 1px solid #334155;
  font-family: "JetBrains Mono", "Fira Code", "SF Mono", "Consolas", "Monaco", "Menlo", monospace;
  overflow-x: auto;
  white-space: pre;
  min-width: max-content;
}

/* 如果没有语法高亮，设置浅色文字 */
#linxi pre code:not(.hljs) {
  color: #E2E8F0;
  background: #1E293B;
  border: 1px solid #334155;
}

/* 图片 */
#linxi img {
  display: block;
  margin: 20px auto;
  max-width: 100%;
  border-radius: 6px;
}

#linxi figure {
  margin: 20px 0;
  text-align: center;
}

#linxi figcaption {
  margin-top: 8px;
  color: #94A3B8;
  font-size: 14px;
}

/* 表格 */
#linxi table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  font-size: 14px;
}

#linxi table tr th {
  background: #1E293B;
  color: #E2E8F0;
  border: 1px solid #334155;
  padding: 10px 12px;
  font-weight: bold;
  text-align: left;
}

#linxi table tr td {
  border: 1px solid #CBD5E1;
  padding: 10px 12px;
  color: #333;
}

#linxi table tr:nth-child(even) td {
  background-color: #F8FAFC;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
  color: #1E293B;
  font-weight: bold;
}

#linxi .footnotes-sep {
  border-top: 1px solid #CBD5E1;
  padding-top: 20px;
  margin-top: 40px;
}

#linxi .footnote-num {
  font-weight: bold;
  color: #334155;
  margin-right: 4px;
}

#linxi .footnote-item p {
  color: #64748B;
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
  margin: 20px 0;
  padding: 16px 20px;
  background: #F1F5F9;
  border: 1px solid #CBD5E1;
  border-left: 4px solid #1E293B;
  border-radius: 6px;
}

#linxi .callout-title {
  font-weight: bold;
  margin-bottom: 8px;
  color: #0F172A;
  font-size: 15px;
}

#linxi .callout-icon {
  margin-right: 6px;
}

#linxi .callout-note { border-left-color: #6366f1; background: #F5F5FF; }
#linxi .callout-tip { border-left-color: #10b981; background: #ECFDF5; }
#linxi .callout-important { border-left-color: #8b5cf6; background: #F5F3FF; }
#linxi .callout-warning { border-left-color: #f59e0b; background: #FFFBEB; }
#linxi .callout-caution { border-left-color: #ef4444; background: #FFF5F5; }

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
  color: #94A3B8;
}
`;
