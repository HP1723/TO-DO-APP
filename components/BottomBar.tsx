import React from 'react';

export const BottomBar: React.FC = () => {
  return (
    <div className="w-full bg-background-dark border-t border-divider p-5 pb-8 z-30 flex flex-col gap-4 sticky bottom-0">
      {/* Primary Actions */}
      <div className="flex gap-3 h-12">
        <button className="flex-1 bg-primary hover:bg-primary-hover text-white rounded-lg font-bold text-sm tracking-wide shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
          <span className="material-symbols-outlined text-[20px]">add</span>
          Add Task
        </button>
        <button aria-label="Edit Task" className="aspect-square border border-[#324467] text-text-secondary hover:text-white hover:border-white hover:bg-divider rounded-lg flex items-center justify-center transition-all active:scale-[0.98]">
          <span className="material-symbols-outlined text-[20px]">edit</span>
        </button>
        <button aria-label="Delete Task" className="aspect-square border border-[#324467] text-text-secondary hover:text-red-400 hover:border-red-400 hover:bg-red-400/10 rounded-lg flex items-center justify-center transition-all active:scale-[0.98]">
          <span className="material-symbols-outlined text-[20px]">delete</span>
        </button>
      </div>

      {/* Secondary Action */}
      <button className="w-full flex items-center justify-center gap-2 py-2 text-[11px] font-bold uppercase tracking-widest text-text-muted hover:text-white transition-colors">
        <span className="material-symbols-outlined text-[16px]">stars</span>
        User Grading
      </button>
    </div>
  );
};