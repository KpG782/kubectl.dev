import React, { ReactNode } from "react";
import TerminalHeader from "./TerminalHeader";

interface TerminalWindowProps {
  readonly children: ReactNode;
  readonly title?: string;
  readonly className?: string;
}

export default function TerminalWindow({
  children,
  title,
  className = "",
}: TerminalWindowProps) {
  return (
    <div className={`terminal-window ${className}`}>
      <TerminalHeader title={title} />
      <div className="terminal-screen min-h-[600px] p-6 relative">
        <div className="relative z-20">{children}</div>
      </div>
    </div>
  );
}
