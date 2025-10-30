
import React, { useState, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { ActionButton } from './components/ActionButton';
import { ResponseDisplay } from './components/ResponseDisplay';
import { generateContent } from './services/geminiService';
import { TASK_CONFIGS } from './constants';
import { translations } from './translations';
import type { Task } from './types';


const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<'en' | 'vn'>('en');

  const toggleLanguage = useCallback(() => {
    setLanguage(lang => (lang === 'en' ? 'vn' : 'en'));
  }, []);

  const t = useMemo(() => translations[language], [language]);

  const tasks: Task[] = useMemo(() => {
    return TASK_CONFIGS.map(config => ({
      ...config,
      label: t.tasks[config.type].label,
      prompt: t.tasks[config.type].prompt,
    }));
  }, [t]);

  const handleTaskClick = useCallback(async (task: Task) => {
    if (!inputText.trim()) {
      setError(t.errorInputRequired);
      return;
    }

    setIsLoading(true);
    setError(null);
    setOutputText('');

    try {
      const fullPrompt = `${task.prompt}\n\n---\n\n${inputText}`;
      const result = await generateContent(fullPrompt);
      setOutputText(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, t.errorInputRequired]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
        <div className="relative">
          <Header title={t.headerTitle} description={t.headerDescription} />
          <button
            onClick={toggleLanguage}
            className="absolute top-0 right-0 px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500"
            aria-label="Toggle language between English and Vietnamese"
          >
            EN / VN
          </button>
        </div>


        <main className="mt-8">
          <div className="w-full bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6">
            <label htmlFor="user-input" className="block text-lg font-semibold text-gray-300 mb-3">
              {t.inputLabel}
            </label>
            <textarea
              id="user-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="w-full h-48 p-4 bg-gray-900 border border-gray-600 rounded-lg resize-y focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-200 placeholder-gray-500"
              disabled={isLoading}
            />
          </div>

          <div className="mt-6">
            <p className="text-lg font-semibold text-gray-300 mb-4 text-center sm:text-left">
              {t.instruction}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {tasks.map((task) => (
                <ActionButton
                  key={task.type}
                  task={task}
                  onClick={handleTaskClick}
                  disabled={isLoading || !inputText.trim()}
                />
              ))}
            </div>
          </div>
          
          {error && (
            <div className="mt-8 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">{t.errorPrefix}</strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <ResponseDisplay 
            output={outputText} 
            isLoading={isLoading} 
            resultTitle={t.resultTitle}
            copyButtonText={t.copyButton}
            placeholderText={t.responsePlaceholder}
            loadingText={t.loadingText}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
