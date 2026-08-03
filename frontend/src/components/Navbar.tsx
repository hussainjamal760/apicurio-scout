import React from 'react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 font-bold text-white shadow-lg shadow-indigo-500/20">
            A
          </div>
          <div>
            <span className="font-semibold text-zinc-100 tracking-tight">Apicurio</span>
            <span className="ml-1 text-sm font-medium text-indigo-400 px-1.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20">Scout</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Apicurio/apicurio-registry"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            Apicurio Registry
          </a>
        </div>
      </div>
    </nav>
  );
}
