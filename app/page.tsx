"use client";

import { useState, useEffect, useRef } from "react";
import TerminalWindow from "@/components/TerminalWindow";
import CommandBlock from "@/components/CommandBlock";
import OutputBlock from "@/components/OutputBlock";
import Footer from "@/components/Footer";
import { journeyData, getTotalSteps } from "@/data/journey";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Terminal,
  CheckCircle2,
} from "lucide-react";

export default function KubectlDev() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [displayedContent, setDisplayedContent] = useState<string[]>([]);
  const contentEndRef = useRef<HTMLDivElement>(null);

  const currentSection = journeyData[currentStep];
  const totalSteps = getTotalSteps();
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  // Auto-scroll to bottom when content updates
  useEffect(() => {
    contentEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayedContent]);

  // Typing effect for content
  useEffect(() => {
    setDisplayedContent([]);
    setIsTyping(true);

    const lines: string[] = [];

    if (currentSection.asciiArt) {
      lines.push(currentSection.asciiArt);
    }

    lines.push(`\n${currentSection.description}\n`);

    if (currentSection.stats) {
      lines.push("\n=== STATS ===");
      for (const [key, value] of Object.entries(currentSection.stats)) {
        lines.push(`${key}: ${value}`);
      }
      lines.push("");
    }

    let lineIdx = 0;
    const typingInterval = setInterval(() => {
      if (lineIdx < lines.length) {
        setDisplayedContent((prev) => [...prev, lines[lineIdx]]);
        lineIdx++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [currentStep, currentSection]);

  // Mark step as completed
  useEffect(() => {
    if (!isTyping && !completedSteps.includes(currentStep)) {
      setCompletedSteps((prev) => [...prev, currentStep]);
    }
  }, [isTyping, currentStep, completedSteps]);

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setCompletedSteps([]);
  };

  const handleJumpToStep = (step: number) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
    }
  };

  return (
    <div
      className="min-h-screen p-4 md:p-8"
      style={{ backgroundColor: "var(--terminal-bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Status Bar */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal style={{ color: "var(--terminal-cyan)" }} size={24} />
            <span className="terminal-text text-sm font-medium">
              {isTyping ? "PROCESSING..." : "READY"}
            </span>
          </div>
          <div className="terminal-text text-sm">
            Step {currentStep + 1} / {totalSteps}
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="mb-6 h-2 rounded overflow-hidden"
          style={{ backgroundColor: "var(--terminal-border)" }}
        >
          <div
            className="h-full transition-all duration-500"
            style={{
              width: `${((currentStep + 1) / totalSteps) * 100}%`,
              backgroundColor: "var(--terminal-green)",
            }}
          />
        </div>

        {/* Terminal Window */}
        <TerminalWindow title={`kubectl.dev - ${currentSection.title}`}>
          <div className="space-y-4">
            {/* Display content with typing effect */}
            {displayedContent.map((line, idx) => (
              <pre
                key={`${currentStep}-line-${idx}-${
                  line?.substring(0, 10) || idx
                }`}
                className="terminal-text whitespace-pre-wrap font-mono text-sm leading-relaxed"
              >
                {line}
              </pre>
            ))}

            {/* Show cursor while typing */}
            {isTyping && <span className="terminal-cursor"></span>}

            {/* Show commands after typing is complete */}
            {!isTyping && currentSection.commands && (
              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-2 terminal-cyan text-lg font-bold">
                  <Terminal size={18} />
                  <span>COMMANDS</span>
                </div>
                {currentSection.commands.map((cmd, idx) => (
                  <div key={`${cmd.command}-${idx}`} className="space-y-2">
                    {cmd.description && (
                      <div className="terminal-text text-xs opacity-70">
                        # {cmd.description}
                      </div>
                    )}
                    <CommandBlock command={cmd.command} />
                    <OutputBlock output={cmd.output} />
                  </div>
                ))}
              </div>
            )}

            {/* Show skills after typing is complete */}
            {!isTyping && currentSection.skills && (
              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 terminal-cyan text-lg font-bold">
                  <CheckCircle2 size={18} />
                  <span>SKILLS LEARNED</span>
                </div>
                {currentSection.skills.map((skill, idx) => (
                  <div
                    key={`${skill.substring(0, 20)}-${idx}`}
                    className="flex items-center gap-2 terminal-text text-sm"
                  >
                    <span style={{ color: "var(--terminal-green)" }}>▸</span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            )}

            <div ref={contentEndRef} />
          </div>
        </TerminalWindow>

        {/* Navigation Controls */}
        <div className="mt-6 flex flex-col gap-4">
          {/* Main Navigation */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={handlePrevious}
              disabled={isFirstStep || isTyping}
              className="flex items-center gap-2 px-6 py-3 rounded border hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-mono"
              style={{
                backgroundColor: "var(--terminal-border)",
                color: "var(--terminal-cyan)",
                borderColor: "var(--terminal-cyan)",
              }}
            >
              <ChevronLeft size={20} />
              <span>PREV</span>
            </button>

            <button
              onClick={handleReset}
              disabled={isTyping}
              className="flex items-center gap-2 px-4 py-3 rounded border hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-mono text-sm"
              style={{
                backgroundColor: "var(--terminal-border)",
                color: "var(--terminal-yellow)",
                borderColor: "var(--terminal-yellow)",
              }}
            >
              <RotateCcw size={20} />
              <span>RESTART</span>
            </button>

            <button
              onClick={handleNext}
              disabled={isLastStep || isTyping}
              className="flex items-center gap-2 px-6 py-3 rounded border hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-mono"
              style={{
                backgroundColor: "var(--terminal-border)",
                color: "var(--terminal-cyan)",
                borderColor: "var(--terminal-cyan)",
              }}
            >
              <span>NEXT</span>
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Quick Jump */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="terminal-text text-xs mr-2">JUMP TO:</span>
            {journeyData.map((section, idx) => {
              const getButtonStyle = () => {
                if (currentStep === idx) {
                  return {
                    backgroundColor: "var(--terminal-green)",
                    color: "var(--terminal-bg)",
                    borderColor: "var(--terminal-green)",
                  };
                }
                if (completedSteps.includes(idx)) {
                  return {
                    backgroundColor: "var(--terminal-border)",
                    color: "var(--terminal-green)",
                    borderColor: "var(--terminal-green)",
                  };
                }
                return {
                  backgroundColor: "transparent",
                  color: "var(--terminal-text)",
                  borderColor: "var(--terminal-border)",
                  opacity: 0.5,
                };
              };

              return (
                <button
                  key={section.id}
                  onClick={() => handleJumpToStep(idx)}
                  disabled={isTyping}
                  className="px-3 py-1 rounded font-mono text-xs border transition-all hover:opacity-90 disabled:cursor-not-allowed"
                  style={getButtonStyle()}
                >
                  {idx}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <div className="terminal-text text-xs opacity-50">
            kubectl.dev © 2025 | Interactive Kubernetes Terminal Journey
          </div>
          <div className="terminal-text text-xs opacity-50 mt-1">
            Built with Next.js, React & Tailwind CSS
          </div>
        </div>
      </div>

      {/* Professional Footer */}
      <Footer />
    </div>
  );
}
