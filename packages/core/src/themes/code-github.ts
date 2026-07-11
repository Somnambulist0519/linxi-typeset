export const codeGithubTheme = `/*
github.com style (c) Vasily Polovnyov <vast@whiteants.net>
*/

/* 代码块样式 - 需要添加 #linxi 前缀以匹配包装后的 HTML */
#linxi .hljs {
  display: block;
  overflow-x: auto;
  padding: 16px;
  color: #333;
  background: #f8f8f8;
}

#linxi .hljs-comment,
#linxi .hljs-quote {
  color: #998;
  font-style: italic;
}

#linxi .hljs-keyword,
#linxi .hljs-selector-tag,
#linxi .hljs-subst {
  color: #333;
  font-weight: bold;
}

#linxi .hljs-number,
#linxi .hljs-literal,
#linxi .hljs-variable,
#linxi .hljs-template-variable,
#linxi .hljs-tag .hljs-attr {
  color: #008080;
}

#linxi .hljs-string,
#linxi .hljs-doctag {
  color: #d14;
}

#linxi .hljs-title,
#linxi .hljs-section,
#linxi .hljs-selector-id {
  color: #900;
  font-weight: bold;
}

#linxi .hljs-subst {
  font-weight: normal;
}

#linxi .hljs-type,
#linxi .hljs-class .hljs-title {
  color: #458;
  font-weight: bold;
}

#linxi .hljs-tag,
#linxi .hljs-name,
#linxi .hljs-attribute {
  color: #000080;
  font-weight: normal;
}

#linxi .hljs-regexp,
#linxi .hljs-link {
  color: #009926;
}

#linxi .hljs-symbol,
#linxi .hljs-bullet {
  color: #990073;
}

#linxi .hljs-built_in,
#linxi .hljs-builtin-name {
  color: #0086b3;
}

#linxi .hljs-meta {
  color: #999;
  font-weight: bold;
}

#linxi .hljs-deletion {
  background: #fdd;
}

#linxi .hljs-addition {
  background: #dfd;
}

#linxi .hljs-emphasis {
  font-style: italic;
}

#linxi .hljs-strong {
  font-weight: bold;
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
