import React, { useState } from 'react';
import { Task } from '../types';
import { TimePicker } from './TimePicker';

interface TaskItemProps {
  task: Task;
  isExpanded: boolean;
  onToggle: () => void;
  onExpand: () => void;
  onDelete: () => void;
  isLast: boolean;
}

export const TaskItem: React.FC<TaskItemProps> = ({ 
  task, 
  isExpanded, 
  onToggle, 
  onExpand,
  onDelete,
  isLast 
}) => {
  const [reminderEnabled, setReminderEnabled] = useState(task.details?.reminder || false);

  if (isExpanded) {
    return (
      <div className="my-4 rounded-xl border border-primary/30 bg-card-dark overflow-hidden shadow-lg shadow-black/20 animate-in fade-in zoom-in-95 duration-200">
        {/* Task Header */}
        <div className="p-4 flex gap-x-4 items-start">
          <input 
            className="h-5 w-5 mt-1 rounded border-[#324467] border-2 bg-transparent text-primary checked:bg-primary checked:border-primary focus:ring-0 focus:outline-none custom-checkbox cursor-pointer" 
            type="checkbox"
            checked={task.completed}
            onChange={onToggle}
          />
          <div 
            className="flex flex-col flex-1 cursor-pointer"
            onClick={onExpand}
          >
            <p className="text-white text-lg font-medium leading-tight">{task.title}</p>
            <p className="text-primary text-sm font-medium mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">alarm</span>
              {task.details?.time ? `${task.details.time.hours}:${task.details.time.minutes} ${task.details.time.period}` : 'Set time'}
            </p>
          </div>
          <button onClick={onExpand} className="text-text-secondary hover:text-white transition-colors">
            <span className="material-symbols-outlined">expand_less</span>
          </button>
        </div>
        
        {/* Reminder Settings Panel */}
        <div className="bg-input-bg/50 border-t border-divider p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col gap-0.5">
              <p className="text-white text-sm font-bold">Reminder</p>
              <p className="text-text-secondary text-xs">Notify when due</p>
            </div>
            <label className={`relative flex h-[24px] w-[44px] cursor-pointer items-center rounded-full border-none p-0.5 transition-colors ${reminderEnabled ? 'bg-primary justify-end' : 'bg-divider justify-start'}`}>
              <div className="h-[20px] w-[20px] rounded-full bg-white shadow-sm transition-all" />
              <input 
                type="checkbox" 
                checked={reminderEnabled} 
                onChange={() => setReminderEnabled(!reminderEnabled)} 
                className="invisible absolute" 
              />
            </label>
          </div>
          
          {/* Time Picker */}
          {reminderEnabled && (
            <TimePicker initialTime={task.details?.time} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`group py-3 border-b border-divider hover:bg-[#18202f] transition-colors rounded-lg px-2 -mx-2 ${isLast ? 'border-b-0' : ''} ${task.completed ? 'opacity-60 hover:opacity-100' : ''}`}>
      <label className="flex gap-x-4 items-center cursor-pointer">
        <input 
          className="peer h-5 w-5 rounded border-[#324467] border-2 bg-transparent text-primary checked:bg-primary checked:border-primary checked:bg-[image:--checkbox-tick-svg] focus:ring-0 focus:ring-offset-0 focus:border-[#324467] focus:outline-none custom-checkbox transition-all" 
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
        />
        <div className="flex flex-col flex-1" onClick={(e) => {
             // If we click text, also trigger expand if not completing?
             // Usually clicking text in this UI toggles checkbox due to label wrap,
             // But let's add an explicit expand button or double click area.
             // The HTML implies the whole row is clickable for the checkbox via the label,
             // but visually the user might want to expand.
             // Let's keep it simple: Expand happens via clicking the text if we want, or we can add a chevron.
             // Based on the screenshot, expanded "Gym Session" has a caret.
             // Let's add an expand interaction for non-completed items if user clicks on the whitespace.
             // For now, let's keep the label wrapping the whole thing for checkbox behavior as per HTML structure.
        }}>
          <p className="text-white text-base font-normal leading-normal peer-checked:line-through peer-checked:text-text-muted transition-all">
            {task.title}
          </p>
          <p className={`text-text-muted text-xs mt-0.5 transition-opacity ${!task.hasTime ? 'opacity-0 group-hover:opacity-100' : ''}`}>
            {task.subtitle}
          </p>
        </div>
        {/* Invisible expand trigger for normal rows to allow entering detail mode */}
        <button 
          onClick={(e) => {
            e.preventDefault(); // Prevent checkbox toggle
            onExpand();
          }}
          className="opacity-0 group-hover:opacity-100 text-text-muted hover:text-white transition-all px-2"
        >
          <span className="material-symbols-outlined text-[20px]">more_horiz</span>
        </button>
      </label>
    </div>
  );
};