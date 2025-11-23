import React from "react";

interface TerminalHeaderProps {
  readonly title?: string;
}

export default function TerminalHeader({
  title = "kubectl.dev - Interactive Terminal",
}: TerminalHeaderProps) {
  return (
    <div className="terminal-header">
      <span className="terminal-dot red"></span>
      <span className="terminal-dot yellow"></span>
      <span className="terminal-dot green"></span>
      <span className="text-sm ml-2" style={{ color: "var(--terminal-text)" }}>
        {title}
      </span>
    </div>
  );
}
