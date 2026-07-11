export const lifeWarmTheme = `/* 生活暖棕风格 - 温馨、舒适、亲和 */
#linxi {
  padding: 5px 22px;
  max-width: 677px;
  margin: 0 auto;
  font-family: "Georgia", "Songti SC", "PingFang SC", "Microsoft YaHei", serif;
  color: #333;
  background-color: transparent;
  word-break: break-word;
}

/* 段落 */
#linxi p {
  margin: 18px 0;
  line-height: 1.85;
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
  color: #92400E;
  padding: 10px 28px;
  border: 2px solid #B45309;
  border-radius: 12px;
  background: #FFFBEB;
  letter-spacing: 1px;
}

#linxi h1 .prefix,
#linxi h1 .suffix {
  display: none;
}

/* 二级标题 */
#linxi h2 {
  margin: 40px 0 20px;
  text-align: left;
}

#linxi h2 .content {
  display: inline-block;
  font-size: 20px;
  font-weight: bold;
  color: #92400E;
  padding-left: 14px;
  border-left: 5px solid #B45309;
  line-height: 1.3;
}

#linxi h2 .prefix,
#linxi h2 .suffix {
  display: none;
}

/* 三级标题 */
#linxi h3 {
  margin: 30px 0 15px;
  text-align: center;
}

#linxi h3 .content {
  display: inline-block;
  font-size: 18px;
  font-weight: bold;
  color: #B45309;
  border-bottom: 2px dotted #B45309;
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
  background-color: #B45309;
  padding: 4px 14px;
  border-radius: 10px;
  line-height: 1.4;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
  display: none;
}

/* 引用 */
#linxi .multiquote-1 {
  margin: 24px 0;
  padding: 18px 22px;
  background: #FEF6E4;
  border-left: 4px solid #B45309;
  border-radius: 10px;
}

#linxi .multiquote-1 p {
  margin: 0;
  color: #333;
  font-size: 15px;
  line-height: 1.8;
  font-style: italic;
  font-family: "Georgia", "Songti SC", serif;
}

#linxi .multiquote-2 {
  margin: 20px 0;
  padding: 16px 20px;
  background: #FFF8E7;
  border-left: 3px solid #92400E;
  border-radius: 10px;
}

#linxi .multiquote-2 p {
  margin: 0;
  color: #555;
  font-size: 15px;
  line-height: 1.8;
  font-style: italic;
  font-family: "Georgia", "Songti SC", serif;
}

#linxi .multiquote-3 {
  margin: 18px 0;
  padding: 14px 18px;
  background: #FFFBF0;
  border-left: 2px solid #B45309;
  border-radius: 10px;
}

#linxi .multiquote-3 p {
  margin: 0;
  color: #666;
  font-size: 14px;
  line-height: 1.8;
  font-style: italic;
  font-family: "Georgia", "Songti SC", serif;
}

/* 列表 */
#linxi ul {
  list-style-type: disc;
  padding-left: 22px;
  margin: 18px 0;
  color: #B45309;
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
  color: #B45309;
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
  color: #92400E;
  margin-top: 6px;
}

#linxi ol ol {
  list-style-type: lower-roman;
  color: #92400E;
}

/* 链接 */
#linxi a {
  color: #92400E;
  text-decoration: none;
  border-bottom: 1px solid #B45309;
  font-weight: 600;
}

/* 加粗 */
#linxi strong {
  color: #92400E;
  font-weight: bold;
}

/* 斜体 */
#linxi em {
  color: #B45309;
  font-style: italic;
}

#linxi em strong {
  color: #92400E;
  font-weight: bold;
}

/* 高亮 */
#linxi mark {
  background: #FEF3C7;
  color: #000;
  padding: 2px 4px;
  border-radius: 3px;
}

/* 删除线 */
#linxi del {
  text-decoration: line-through;
  color: #A8A29E;
}

/* 分隔线 */
#linxi hr {
  margin: 30px auto;
  border: none;
  height: 2px;
  width: 60%;
  background: linear-gradient(to right, transparent, #B45309, transparent);
}

/* 行内代码 */
#linxi p code,
#linxi li code {
  color: #92400E;
  background: #FEF6E4;
  border: 1px solid #FDE68A;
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
  background: #FEF6E4;
  font-size: 13px;
  line-height: 1.6;
  border-radius: 10px;
  border: 1px solid #FDE68A;
  font-family: "SF Mono", "Consolas", "Monaco", "Menlo", monospace;
  overflow-x: auto;
  white-space: pre;
  min-width: max-content;
}

/* 如果没有语法高亮，设置默认样式 */
#linxi pre code:not(.hljs) {
  color: #333;
  background: #FEF6E4;
  border: 1px solid #FDE68A;
}

/* 图片 */
#linxi img {
  display: block;
  margin: 20px auto;
  max-width: 100%;
  border-radius: 10px;
}

#linxi figure {
  margin: 20px 0;
  text-align: center;
}

#linxi figcaption {
  margin-top: 8px;
  color: #A8A29E;
  font-size: 14px;
  font-style: italic;
  font-family: "Georgia", "Songti SC", serif;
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
  background: #B45309;
  color: #fff;
  border: 1px solid #B45309;
  padding: 10px 12px;
  font-weight: bold;
  text-align: left;
}

#linxi table tr td {
  border: 1px solid #FDE68A;
  padding: 10px 12px;
  color: #333;
}

#linxi table tr:nth-child(even) td {
  background-color: #FFFBEB;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
  color: #92400E;
  font-weight: bold;
}

#linxi .footnotes-sep {
  border-top: 1px solid #FDE68A;
  padding-top: 20px;
  margin-top: 40px;
}

#linxi .footnote-num {
  font-weight: bold;
  color: #B45309;
  margin-right: 4px;
}

#linxi .footnote-item p {
  color: #A8A29E;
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
  padding: 18px 22px;
  background: #FFFBEB;
  border: 1px solid #FDE68A;
  border-left: 4px solid #B45309;
  border-radius: 10px;
}

#linxi .callout-title {
  font-weight: bold;
  margin-bottom: 8px;
  color: #92400E;
  font-size: 15px;
  font-family: "Georgia", "Songti SC", serif;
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
  border-radius: 10px;
}

#linxi .imageflow-caption {
  text-align: center;
  margin-top: 0px;
  padding-top: 0px;
  color: #A8A29E;
}
`;
