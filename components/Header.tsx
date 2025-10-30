
import React from 'react';

interface HeaderProps {
  title: string;
  description: string;
  onLanguageToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, description, onLanguageToggle }) => {
  return (
    <header className="relative text-center border-b border-slate-800 pb-6">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
        {title}
      </h1>
      <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto whitespace-pre-wrap">
        {description}
      </p>
       <button
            onClick={onLanguageToggle}
            className="absolute top-0 right-0 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 text-xs font-bold"
            aria-label="Toggle language between English and Vietnamese"
          >
            EN/VN
       </button>
    </header>
  );
};