import React from 'react';

interface NavbarProps {
  onChangeApiKey: () => void;
}

export default function Navbar({ onChangeApiKey }: NavbarProps) {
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
            Apicurio Scout
          </span>
          <div className="flex items-center gap-2 font-mono text-[12px] bg-surface-container px-2 py-0.5 border border-outline-variant rounded-DEFAULT text-on-surface-variant">
            Apicurio/apicurio-registry
            <span className="text-outline">|</span>
            <span className="text-primary">main</span>
            <span className="text-outline">:</span>
            <span>active</span>
          </div>
        </div>

        <div className="flex items-center">
          <button
            onClick={onChangeApiKey}
            className="border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary transition-all font-mono text-[11px] uppercase tracking-widest px-3 py-1.5 rounded-none flex items-center gap-1.5 hover:bg-surface-container-low cursor-pointer"
          >
            Change API Key
          </button>
        </div>
      </div>
    </header>
  );
}
