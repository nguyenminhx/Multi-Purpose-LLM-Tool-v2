
import React from 'react';
import type { HistoryItem } from '../types';

interface HistoryPanelProps {
  history: HistoryItem[];
  onItemClick: (item: HistoryItem) => void;
  onClear: () => void;
  title: string;
  clearButtonText: string;
  placeholderText: string;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onItemClick, onClear, title, clearButtonText, placeholderText }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl shadow-lg p-6 h-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-slate-200">{title}</h2>
        {history.length > 0 && (
          <button 
            onClick={onClear} 
            className="px-3 py-1 text-xs font-bold text-slate-400 bg-slate-700/50 rounded-md hover:bg-slate-700 hover:text-slate-200 transition-colors"
          >
            {clearButtonText}
          </button>
        )}
      </div>
      <div className="overflow-y-auto h-[calc(100vh-200px)] space-y-3 pr-2 -mr-2">
        {history.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-slate-500 text-center">{placeholderText}</p>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              onClick={() => onItemClick(item)}
              className="p-3 bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-700/70 border border-transparent hover:border-indigo-500 transition-all duration-200"
            >
              <p className="font-semibold text-indigo-400 text-sm">{item.taskLabel}</p>
              <p className="text-slate-400 text-sm mt-1 truncate">
                {item.inputText}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
