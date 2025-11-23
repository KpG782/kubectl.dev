import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          {/* Creator Info */}
          <div>
            <p className="text-gray-300 font-medium">Ken Patrick Garcia</p>
            <p className="text-gray-500 text-sm">
              Full-Stack Developer | CS @ UMak
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-4 text-sm">
            <a
              href="https://github.com/KpG782"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://kpgarcia.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              Portfolio
            </a>
            <a
              href="https://linkedin.com/in/ken-patrick-garcia"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} kubectl.dev - Built with Next.js &
            TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
