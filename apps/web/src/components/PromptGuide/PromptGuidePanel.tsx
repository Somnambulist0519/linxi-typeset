import { useEffect, useRef, useState } from "react";
import { Copy, Check, Sparkles } from "lucide-react";
import { useThemeStore } from "../../store/themeStore";
import { getThemePrompt } from "../../config/themePrompts";
import "./PromptGuide.css";

const STEPS = [
  {
    n: 1,
    title: "复制提示词",
    desc: "把下面的提示词复制，发给豆包 / DeepSeek 等 AI。",
  },
  {
    n: 2,
    title: "发送你的文章",
    desc: "把你的原始（混乱）文章也发给 AI，让它按提示词整理。",
  },
  {
    n: 3,
    title: "粘贴回来",
    desc: "把 AI 整理好的文字，粘贴到左侧编辑器，右侧实时预览。",
  },
];

export function PromptGuidePanel() {
  const themeId = useThemeStore((s) => s.themeId);
  const themeName = useThemeStore((s) => s.themeName);
  const prompt = getThemePrompt(themeId);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 切换主题时重置"已复制"状态
  useEffect(() => {
    setCopied(false);
  }, [themeId]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(prompt);
      } else {
        textareaRef.current?.select();
        document.execCommand("copy");
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // 忽略复制失败
    }
  };

  return (
    <div className="prompt-guide">
      <div className="prompt-guide__header">
        <div className="prompt-guide__logo">
          <Sparkles size={18} />
        </div>
        <div>
          <h3 className="prompt-guide__title">排版小助手</h3>
          <p className="prompt-guide__subtitle">3 步，让 AI 帮你整理排版</p>
        </div>
      </div>

      <ol className="prompt-guide__steps">
        {STEPS.map((step) => (
          <li key={step.n} className="prompt-guide__step">
            <span className="prompt-guide__step-n">{step.n}</span>
            <div>
              <p className="prompt-guide__step-title">{step.title}</p>
              <p className="prompt-guide__step-desc">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="prompt-guide__prompt-block">
        <div className="prompt-guide__prompt-top">
          <span className="prompt-guide__prompt-label">当前主题专属提示词</span>
          <span className="prompt-guide__theme-chip">{themeName}</span>
        </div>
        <textarea
          ref={textareaRef}
          className="prompt-guide__prompt-text"
          readOnly
          value={prompt}
          spellCheck={false}
        />
        <button
          className={`prompt-guide__copy-btn ${copied ? "is-copied" : ""}`}
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check size={16} /> 已复制 ✓
            </>
          ) : (
            <>
              <Copy size={16} /> 复制提示词
            </>
          )}
        </button>
      </div>

      <p className="prompt-guide__tip">💡 提示词会随你当前选择的主题自动切换</p>
    </div>
  );
}
