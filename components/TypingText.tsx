"use client";

import React from "react";
import { useTypingEffect } from "@/hooks/useTypingEffect";

interface TypingTextProps {
  readonly text: string;
  readonly speed?: number;
  readonly startDelay?: number;
  readonly onComplete?: () => void;
  readonly showCursor?: boolean;
  readonly className?: string;
}

export default function TypingText({
  text,
  speed = 30,
  startDelay = 0,
  onComplete,
  showCursor = true,
  className = "",
}: TypingTextProps) {
  const { displayedText, isComplete } = useTypingEffect({
    text,
    speed,
    startDelay,
    onComplete,
  });

  return (
    <span className={`typing-text ${className}`}>
      {displayedText}
      {!isComplete && showCursor && <span className="terminal-cursor"></span>}
    </span>
  );
}
