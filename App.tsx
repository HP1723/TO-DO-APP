import React, { useState } from 'react';
import { Header } from './components/Header';
import { TaskItem } from './components/TaskItem';
import { BottomBar } from './components/BottomBar';
import { AIChat } from './components/AIChat';
import { Task } from './types';

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Buy Groceries',
    subtitle: 'Today at 5:00 PM',
    completed: false,
    hasTime: true,
  },
  {
    id: '2',
    title: 'Gym Session',
    subtitle: '07:00 AM',
    completed: false,
    hasTime: true,
    details: {
      reminder: true,
      time: { hours: '07', minutes: '00', period: 'AM' }
    }
  },
  {
    id: '3',
    title: 'Read Book',
    subtitle: 'Add time...',
    completed: false,
    hasTime: false,
  },
  {
    id: '4',
    title: 'Email Client',
    subtitle: 'Completed',
    completed: true,
    hasTime: false,
  }
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>('2');
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, completed: !t.completed, subtitle: !t.completed ? 'Completed' : (t.hasTime ? 'Today' : 'Add time...') };
      }
      return t;
    }));
  };

  const toggleExpand = (id: string) => {
    setExpandedTaskId(prev => prev === id ? null : id);
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    if (expandedTaskId === id) setExpandedTaskId(null);
  };

  const activeCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="w-full max-w-md bg-background-dark h-screen flex flex-col relative shadow-2xl overflow-hidden border-x border-divider font-display text-text-main">
      <Header onToggleChat={() => setIsChatOpen(true)} />
      
      <AIChat 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        tasks={tasks}
      />

      {/* Divider */}
      <div className="h-px bg-divider mx-5 mb-2"></div>
      
      {/* Reminder MetaText */}
      <p className="text-text-secondary text-xs font-medium uppercase tracking-widest text-center py-3">
        Focus Mode: {activeCount} Tasks Pending
      </p>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto px-4 pb-24 scrollbar-hide">
        {tasks.map((task, index) => (
          <TaskItem 
            key={task.id}
            task={task}
            isExpanded={expandedTaskId === task.id}
            onToggle={() => toggleTask(task.id)}
            onExpand={() => toggleExpand(task.id)}
            onDelete={() => deleteTask(task.id)}
            isLast={index === tasks.length - 1}
          />
        ))}
      </div>

      <BottomBar />
    </div>
  );
}