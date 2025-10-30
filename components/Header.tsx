
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
        Multi-Purpose LLM Tool
      </h1>
      <p className="mt-4 text-lg text-gray-400">
        Your one-stop utility for text transformation with the power of Gemini.
      </p>
    </header>
  );
};
