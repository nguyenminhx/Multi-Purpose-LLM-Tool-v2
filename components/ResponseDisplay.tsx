
import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface ResponseDisplayProps {
  output: string;
  isLoading: boolean;
  resultTitle: string;
  copyButtonText: string;
  placeholderText: string;
  loadingText: string;
}

export const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ output, isLoading, resultTitle, copyButtonText, placeholderText, loadingText }) => {
  if (isLoading) {
    return (
      <div className="mt-8 p-6 w-full h-60 flex flex-col items-center justify-center bg-slate-800/50 border border-dashed border-slate-700 rounded-xl">
        <LoadingSpinner />
        <p className="text-slate-400 mt-4 animate-pulse">{loadingText}</p>
      </div>
    );
  }

  if (!output) {
    return (
      <div className="mt-8 p-6 w-full h-60 flex items-center justify-center bg-slate-800/50 border border-dashed border-slate-700 rounded-xl">
        <p className="text-slate-500">{placeholderText}</p>
      </div>
    );
  }
  
  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className="mt-8 w-full">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-semibold text-slate-200">{resultTitle}</h2>
        <button 
          onClick={handleCopy} 
          className="flex items-center px-3 py-1.5 text-sm bg-slate-700 hover:bg-slate-600 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
          {copyButtonText}
        </button>
      </div>
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-inner">
        <pre className="p-6 text-slate-300 whitespace-pre-wrap break-words font-mono text-sm leading-relaxed overflow-x-auto">
          <code>{output}</code>
        </pre>
      </div>
    </div>
  );
};
