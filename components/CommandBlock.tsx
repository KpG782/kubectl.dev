import React from "react";

interface CommandBlockProps {
  readonly command: string;
  readonly prompt?: string;
  readonly showCursor?: boolean;
}

export default function CommandBlock({
  command,
  prompt = "$",
  showCursor = false,
}: CommandBlockProps) {
  return (
    <div className="flex items-start gap-2 my-2">
      <span className="terminal-cyan font-bold">{prompt}</span>
      <span className="terminal-command flex-1">
        {command}
        {showCursor && <span className="terminal-cursor"></span>}
      </span>
    </div>
  );
}
