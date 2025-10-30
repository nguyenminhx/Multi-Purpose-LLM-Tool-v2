
import React from 'react';
import type { Task } from '../types';

interface ActionButtonProps {
  task: Task;
  onClick: (task: Task) => void;
  disabled: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ task, onClick, disabled }) => {
  return (
    <button
      onClick={() => onClick(task)}
      disabled={disabled}
      className="flex flex-col items-center justify-center p-3 text-center font-semibold text-slate-300 bg-slate-800/50 border border-slate-700 rounded-lg shadow-md hover:bg-slate-700/50 hover:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transition-all duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="text-indigo-400 mb-2">{task.icon}</div>
      <span className="text-sm">{task.label}</span>
    </button>
  );
};
