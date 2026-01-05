import React from 'react';

interface HeaderProps {
  onToggleChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleChat }) => {
  return (
    <header className="flex items-center justify-between p-5 pb-4 bg-background-dark z-20">
      <button className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-divider transition-colors">
        <span className="material-symbols-outlined text-[24px]">menu</span>
      </button>
      <h1 className="text-white text-xl font-bold tracking-tight text-center">TO-DO</h1>
      <div className="flex gap-2">
        <button 
          onClick={onToggleChat}
          className="text-primary flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 transition-all active:scale-90"
        >
          <span className="material-symbols-outlined text-[24px]">sparkle</span>
        </button>
      </div>
    </header>
  );
};