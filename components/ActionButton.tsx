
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
      className="flex flex-col items-center justify-center p-3 sm:p-4 text-center font-semibold text-gray-200 bg-gray-800 border border-gray-700 rounded-lg shadow-md hover:bg-gray-700/50 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition-all duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
    >
      <div className="text-blue-400 mb-2">{task.icon}</div>
      <span className="text-sm sm:text-base">{task.label}</span>
    </button>
  );
};
