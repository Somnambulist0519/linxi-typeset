export const ecommerceOrangeTheme = `/* 电商橙风格 - 活力、温暖、亲和 */
#linxi {
  padding: 5px 20px;
  max-width: 677px;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Helvetica Neue", sans-serif;
  color: #333;
  background-color: transparent;
  word-break: break-word;
}

/* 段落 */
#linxi p {
  margin: 18px 0;
  line-height: 1.8;
  text-align: justify;
  color: #333;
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
  color: #000;
  padding: 10px 28px;
  background: #FFF3E6;
  border-radius: 30px;
  letter-spacing: 1px;
}

#linxi h1 .prefix,
#linxi h1 .suffix {
  display: none;
}

/* 二级标题 */
#linxi h2 {
  margin: 40px 0 20px;
}

#linxi h2 .content {
  display: inline-block;
  font-size: 20px;
  font-weight: bold;
  color: #FF6B35;
  padding-left: 14px;
  border-left: 6px solid #FF6B35;
  line-height: 1.3;
}

#linxi h2 .prefix,
#linxi h2 .suffix {
  display: none;
}

/* 三级标题 */
#linxi h3 {
  margin: 30px 0 15px;
}

#linxi h3 .content {
  display: inline-block;
  font-size: 18px;
  font-weight: bold;
  color: #000;
  border-bottom: 2px dashed #F7931E;
  padding-bottom: 4px;
}

#linxi h3 .prefix,
#linxi h3 .suffix {
  display: none;
}

/* 四级标题 */
#linxi h4 {
  margin: 25px 0 10px;
}

#linxi h4 .content {
  display: inline-block;
  font-size: 16px;
  font-weight: bold;
  color: #fff;
  background-color: #F7931E;
  padding: 4px 14px;
  border-radius: 20px;
  line-height: 1.4;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
  display: none;
}

/* 引用 */
#linxi .multiquote-1 {
  margin: 24px 0;
  padding: 16px 20px;
  background: #FFF7ED;
  border-left: 4px solid #FF6B35;
  border-radius: 8px;
}

#linxi .multiquote-1 p {
  margin: 0;
  color: #333;
  font-size: 15px;
  line-height: 1.7;
}

#linxi .multiquote-2 {
  margin: 20px 0;
  padding: 14px 18px;
  background: #FFFAF0;
  border-left: 3px solid #F7931E;
  border-radius: 8px;
}

#linxi .multiquote-2 p {
  margin: 0;
  color: #555;
  font-size: 15px;
  line-height: 1.7;
}

#linxi .multiquote-3 {
  margin: 18px 0;
  padding: 12px 16px;
  background: #FFFCF5;
  border-left: 2px solid #FF6B35;
  border-radius: 8px;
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
  padding-left: 22px;
  margin: 18px 0;
  color: #FF6B35;
}

#linxi ul li {
  margin-bottom: 8px;
  line-height: 1.7;
}

#linxi li section {
  color: #333;
  font-size: 16px;
}

#linxi ol {
  list-style-type: decimal;
  padding-left: 22px;
  margin: 18px 0;
  color: #F7931E;
  font-weight: bold;
}

#linxi ol li {
  margin-bottom: 8px;
  line-height: 1.7;
}

#linxi ol li section {
  color: #333;
  font-weight: normal;
  font-size: 16px;
}

#linxi ul ul {
  list-style-type: circle;
  color: #F7931E;
  margin-top: 6px;
}

#linxi ol ol {
  list-style-type: lower-alpha;
  color: #F7931E;
}

/* 链接 */
#linxi a {
  color: #FF6B35;
  text-decoration: none;
  border-bottom: 1px solid #FF6B35;
  font-weight: 600;
}

/* 加粗 */
#linxi strong {
  color: #E85D04;
  font-weight: bold;
}

/* 斜体 */
#linxi em {
  color: #333;
  font-style: italic;
}

#linxi em strong {
  color: #E85D04;
  font-weight: bold;
}

/* 高亮 */
#linxi mark {
  background: #FFE8CC;
  color: #000;
  padding: 2px 4px;
  border-radius: 3px;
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
  height: 2px;
  background: linear-gradient(to right, transparent, #FF6B35, #F7931E, transparent);
}

/* 行内代码 */
#linxi p code,
#linxi li code {
  color: #E85D04;
  background: #FFF3E6;
  border: 1px solid #FFD9B3;
  padding: 2px 6px;
  margin: 0 2px;
  border-radius: 4px;
  font-size: 14px;
  font-family: "SF Mono", "Consolas", "Monaco", "Menlo", monospace;
}

/* 代码块 */
#linxi pre code.hljs {
  display: block;
  padding: 16px;
  background: #FFF8F0;
  font-size: 13px;
  line-height: 1.6;
  border-radius: 10px;
  border: 1px solid #FFE0C4;
  font-family: "SF Mono", "Consolas", "Monaco", "Menlo", monospace;
  overflow-x: auto;
  white-space: pre;
  min-width: max-content;
}

/* 如果没有语法高亮，设置默认样式 */
#linxi pre code:not(.hljs) {
  color: #333;
  background: #FFF8F0;
  border: 1px solid #FFE0C4;
}

/* 图片 */
#linxi img {
  display: block;
  margin: 20px auto;
  max-width: 100%;
  border-radius: 8px;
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
  border-radius: 8px;
  overflow: hidden;
}

#linxi table tr th {
  background: #F7931E;
  color: #fff;
  border: 1px solid #F7931E;
  padding: 10px 12px;
  font-weight: bold;
  text-align: left;
}

#linxi table tr td {
  border: 1px solid #FFE0C4;
  padding: 10px 12px;
  color: #333;
}

#linxi table tr:nth-child(even) td {
  background-color: #FFFAF0;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
  color: #FF6B35;
  font-weight: bold;
}

#linxi .footnotes-sep {
  border-top: 1px solid #FFD9B3;
  padding-top: 20px;
  margin-top: 40px;
}

#linxi .footnote-num {
  font-weight: bold;
  color: #F7931E;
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
  margin: 24px 0;
  padding: 16px 20px;
  background: #FFFAF0;
  border: 1px solid #FFE0C4;
  border-left: 4px solid #FF6B35;
  border-radius: 8px;
}

#linxi .callout-title {
  font-weight: bold;
  margin-bottom: 8px;
  color: #E85D04;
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
  border-radius: 8px;
}

#linxi .imageflow-caption {
  text-align: center;
  margin-top: 0px;
  padding-top: 0px;
  color: #888;
}
`;
