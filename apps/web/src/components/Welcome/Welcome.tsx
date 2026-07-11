import { FolderOpen } from "lucide-react";
import { useFileSystem } from "../../hooks/useFileSystem";
import "./Welcome.css";

export function Welcome() {
  const { selectWorkspace } = useFileSystem();

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <div className="welcome-art" aria-hidden="true">
          <svg
            width="200"
            height="150"
            viewBox="0 0 200 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="lxW" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6d28d9" />
                <stop offset="50%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#db2777" />
              </linearGradient>
            </defs>
            <rect
              x="24"
              y="20"
              width="152"
              height="110"
              rx="18"
              fill="url(#lxW)"
              opacity="0.12"
            />
            <rect
              x="40"
              y="36"
              width="120"
              height="12"
              rx="6"
              fill="url(#lxW)"
            />
            <rect
              x="40"
              y="60"
              width="92"
              height="10"
              rx="5"
              fill="url(#lxW)"
              opacity="0.85"
            />
            <rect
              x="40"
              y="80"
              width="120"
              height="10"
              rx="5"
              fill="url(#lxW)"
              opacity="0.65"
            />
            <rect
              x="40"
              y="100"
              width="70"
              height="10"
              rx="5"
              fill="url(#lxW)"
              opacity="0.5"
            />
            <circle cx="158" cy="108" r="14" fill="url(#lxW)" />
            <circle cx="158" cy="108" r="6" fill="#fff" />
          </svg>
        </div>
        <img
          src="./favicon.svg"
          alt="林希的排版工具 Logo"
          className="welcome-logo"
        />
        <h1>林希的排版工具</h1>
        <p className="welcome-sub">Markdown 一键排版，优雅发布公众号</p>
        <div className="welcome-features">
          <span>⚡ 一键排版</span>
          <span>🎨 22 套主题</span>
          <span>📋 复制到公众号</span>
        </div>
        <button className="btn-primary" onClick={selectWorkspace}>
          <FolderOpen size={20} />
          选择工作区文件夹
        </button>
      </div>
    </div>
  );
}
