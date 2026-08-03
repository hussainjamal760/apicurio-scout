import React from 'react';

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background border-b border-outline-variant h-14">
      <div className="flex items-center justify-between h-full px-6 w-full">
        <div className="flex items-center gap-4">
          <img 
            alt="Apicurio Scout Logo" 
            className="h-6 w-auto object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAu2TfeE4fvTvS41n-FkfHaXog0Gt9BB2zmsmGHJJjzVp-ypKcSFIYLYulZnaYzShxZdB5sbSy9m1DUpa7kKhS03Hes2XDG7YfzaHGaw5K9jPIzaN_rDDs8MeXK-hcqTR6alJkyUbZNvvrG-16mZX0dY1HnsP4bWqXt82nHQ12qQ0nhBUbXmV3LIMbpxGmB2BWaBfHPNUloq59s8rmSowxznKI29A5utu1zZJYjlKNhrWzDPlS7kfvM"
          />
          <span className="font-semibold text-[18px] tracking-tight border-r border-outline-variant pr-4 mr-4 text-primary">
            Contribution Scout
          </span>
          <div className="flex items-center gap-2 font-mono text-[12px] bg-surface-container px-2 py-0.5 border border-outline-variant rounded-DEFAULT text-on-surface-variant">
            <span className="material-symbols-outlined text-[14px]">account_tree</span>
            Apicurio/apicurio-registry
            <span className="text-outline">|</span>
            <span className="text-primary">main</span>
            <span className="text-outline">:</span>
            <span>active</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <nav className="flex items-center gap-6 mr-4 font-mono text-[11px] uppercase tracking-wider">
            <a className="text-primary border-b-2 border-primary py-4" href="#">Analyzer</a>
            <a className="text-on-surface-variant hover:text-on-surface transition-colors py-4" href="#">History</a>
            <a className="text-on-surface-variant hover:text-on-surface transition-colors py-4" href="#">Documentation</a>
          </nav>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
          </div>
        </div>
      </div>
    </header>
  );
}
