export const eduBookTheme = `/* 教育书卷风格 - 经典书籍质感、衬线字体、温暖书卷气息 */
#linxi {
  padding: 5px 22px;
  max-width: 677px;
  margin: 0 auto;
  font-family: "Georgia", "Times New Roman", "Songti SC", "STSong", "SimSun", serif;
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
  text-indent: 0;
}

/* 一级标题 */
#linxi h1 {
  margin: 52px 0 32px;
  text-align: center;
}

#linxi h1 .content {
  display: inline-block;
  font-size: 24px;
  font-weight: bold;
  color: #3D2B1F;
  padding-bottom: 14px;
  border-bottom: 2px solid #3D2B1F;
  letter-spacing: 2px;
}

#linxi h1 .prefix,
#linxi h1 .suffix {
  display: none;
}

/* 二级标题 */
#linxi h2 {
  margin: 40px 0 20px;
  padding-bottom: 8px;
  border-bottom: 1px solid #D6CCC2;
}

#linxi h2 .content {
  display: inline-block;
  font-size: 20px;
  font-weight: bold;
  color: #3D2B1F;
  padding-left: 12px;
  border-left: 5px solid #3D2B1F;
  line-height: 1.3;
  letter-spacing: 1px;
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
  color: #5C3D2E;
  line-height: 1.3;
  letter-spacing: 0.5px;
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
  color: #7B5E4A;
  line-height: 1.4;
  font-style: italic;
}

#linxi h4 .prefix,
#linxi h4 .suffix {
  display: none;
}

/* 引用 */
#linxi .multiquote-1 {
  margin: 24px 0;
  padding: 18px 22px;
  background: #FAF6F0;
  border-left: 4px solid #3D2B1F;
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
  margin: 22px 0;
  padding: 16px 20px;
  background: #F8F3EC;
  border-left: 3px solid #5C3D2E;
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
  margin: 20px 0;
  padding: 14px 18px;
  background: #F5F0E8;
  border-left: 2px solid #7B5E4A;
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
  list-style-type: disc;
  padding-left: 24px;
  margin: 18px 0;
  color: #3D2B1F;
}

#linxi ul li {
  margin-bottom: 6px;
  line-height: 1.8;
}

#linxi li section {
  color: #1a1a1a;
  font-size: 16px;
}

#linxi ol {
  list-style-type: decimal;
  padding-left: 24px;
  margin: 18px 0;
  color: #3D2B1F;
  font-weight: bold;
}

#linxi ol li {
  margin-bottom: 6px;
  line-height: 1.8;
}

#linxi ol li section {
  color: #1a1a1a;
  font-weight: normal;
  font-size: 16px;
}

#linxi ul ul {
  list-style-type: circle;
  color: #5C3D2E;
  margin-top: 6px;
}

#linxi ol ol {
  list-style-type: lower-roman;
  color: #5C3D2E;
}

/* 链接 */
#linxi a {
  color: #3D2B1F;
  text-decoration: none;
  border-bottom: 1px solid #3D2B1F;
  font-weight: 600;
}

/* 加粗 */
#linxi strong {
  color: #000;
  font-weight: bold;
}

/* 斜体 */
#linxi em {
  color: #5C3D2E;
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
  margin: 36px auto;
  border: none;
  height: 1px;
  background: #D6CCC2;
  width: 80px;
}

/* 行内代码 */
#linxi p code,
#linxi li code {
  color: #5C3D2E;
  background: #FAF6F0;
  border: 1px solid #D6CCC2;
  padding: 2px 6px;
  margin: 0 2px;
  border-radius: 2px;
  font-size: 14px;
  font-family: "Courier New", "Consolas", "Monaco", monospace;
}

/* 代码块 */
#linxi pre code.hljs {
  display: block;
  padding: 16px;
  background: #FAF6F0;
  font-size: 13px;
  line-height: 1.6;
  border-radius: 2px;
  border: 1px solid #D6CCC2;
  font-family: "Courier New", "Consolas", "Monaco", monospace;
  overflow-x: auto;
  white-space: pre;
  min-width: max-content;
}

/* 语法高亮 - 书卷暖色系 */
#linxi .hljs-comment,
#linxi .hljs-quote {
  color: #9C8B7A;
  font-style: italic;
}

#linxi .hljs-keyword,
#linxi .hljs-selector-tag,
#linxi .hljs-subst {
  color: #3D2B1F;
  font-weight: bold;
}

#linxi .hljs-number,
#linxi .hljs-literal,
#linxi .hljs-variable,
#linxi .hljs-template-variable {
  color: #8B5E3C;
}

#linxi .hljs-string,
#linxi .hljs-doctag {
  color: #6B8E23;
}

#linxi .hljs-title,
#linxi .hljs-section,
#linxi .hljs-selector-id {
  color: #7B5E4A;
  font-weight: bold;
}

#linxi .hljs-type,
#linxi .hljs-class .hljs-title {
  color: #5C3D2E;
  font-weight: bold;
}

#linxi .hljs-tag,
#linxi .hljs-name,
#linxi .hljs-attribute {
  color: #8B4513;
}

#linxi .hljs-regexp,
#linxi .hljs-link {
  color: #6B8E23;
}

#linxi .hljs-symbol,
#linxi .hljs-bullet {
  color: #A0522D;
}

#linxi .hljs-built_in,
#linxi .hljs-builtin-name {
  color: #5C3D2E;
}

#linxi .hljs-meta {
  color: #9C8B7A;
}

#linxi .hljs-deletion {
  color: #B33D25;
}

#linxi .hljs-addition {
  color: #6B8E23;
}

#linxi .hljs-emphasis {
  font-style: italic;
}

#linxi .hljs-strong {
  font-weight: bold;
}

/* 如果没有语法高亮 */
#linxi pre code:not(.hljs) {
  color: #1a1a1a;
  background: #FAF6F0;
  border: 1px solid #D6CCC2;
}

/* 图片 */
#linxi img {
  display: block;
  margin: 20px auto;
  max-width: 100%;
  border-radius: 2px;
  box-shadow: 0 4px 12px rgba(61, 43, 31, 0.1);
}

#linxi figure {
  margin: 20px 0;
  text-align: center;
}

#linxi figcaption {
  margin-top: 8px;
  color: #9C8B7A;
  font-size: 14px;
  font-style: italic;
  font-family: "Georgia", serif;
}

/* 表格 */
#linxi table {
  width: 100%;
  border-collapse: collapse;
  margin: 22px 0;
  font-size: 14px;
}

#linxi table tr th {
  background: #FAF6F0;
  color: #3D2B1F;
  border: 1px solid #D6CCC2;
  padding: 10px 12px;
  font-weight: bold;
  text-align: left;
}

#linxi table tr td {
  border: 1px solid #D6CCC2;
  padding: 10px 12px;
  color: #1a1a1a;
}

#linxi table tr:nth-child(even) td {
  background-color: #FAF6F0;
}

/* 脚注 */
#linxi .footnote-word,
#linxi .footnote-ref {
  color: #3D2B1F;
  font-weight: bold;
}

#linxi .footnotes-sep {
  border-top: 1px solid #D6CCC2;
  padding-top: 20px;
  margin-top: 40px;
}

#linxi .footnote-num {
  font-weight: bold;
  color: #3D2B1F;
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
  background: #FAF6F0;
  border: 1px solid #D6CCC2;
  border-left: 4px solid #3D2B1F;
  border-radius: 2px;
}

#linxi .callout-title {
  font-weight: bold;
  margin-bottom: 8px;
  color: #3D2B1F;
  font-size: 15px;
  font-family: "Georgia", serif;
}

#linxi .callout-icon {
  margin-right: 6px;
}

#linxi .callout-note {
  border-left-color: #3D2B1F;
  background: #FAF6F0;
}

#linxi .callout-tip {
  border-left-color: #6B8E23;
  background: #F4F8EC;
}

#linxi .callout-important {
  border-left-color: #7B5E4A;
  background: #F8F3EC;
}

#linxi .callout-warning {
  border-left-color: #D97706;
  background: #FFF8EA;
}

#linxi .callout-caution {
  border-left-color: #B33D25;
  background: #FDF0ED;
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
