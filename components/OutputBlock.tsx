import React from "react";

interface OutputBlockProps {
  readonly output: string | readonly string[];
  readonly className?: string;
}

export default function OutputBlock({
  output,
  className = "",
}: OutputBlockProps) {
  const lines = Array.isArray(output) ? output : [output];

  return (
    <div className={`terminal-text my-2 ${className}`}>
      {lines.map((line, idx) => (
        <div
          key={`output-${idx}-${line
            .substring(0, 30)
            .replaceAll(/\s+/g, "-")}-${line.length}`}
          className="leading-relaxed"
        >
          {line}
        </div>
      ))}
    </div>
  );
}
