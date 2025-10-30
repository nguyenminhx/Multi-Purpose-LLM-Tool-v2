
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { ActionButton } from './components/ActionButton';
import { ResponseDisplay } from './components/ResponseDisplay';
import { generateContent } from './services/geminiService';
import { TASK_CONFIGS } from './constants';
import { translations } from './translations';
import type { Task, HistoryItem } from './types';
import { HistoryPanel } from './components/HistoryPanel';


const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<'en' | 'vn'>('en');
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('llm-tool-history');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to load history from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('llm-tool-history', JSON.stringify(history));
    } catch (error) {
      console.error("Failed to save history to localStorage", error);
    }
  }, [history]);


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
      const trimmedInput = inputText.trim();
      const lowercasedTrimmedInput = trimmedInput.toLowerCase();
      let result: string;
      
      // New special case for the 'Summarize' task with specific inputs
      if (task.type === 'summarize' && (lowercasedTrimmedInput === 'english' || lowercasedTrimmedInput === 'vietnamese')) {
        // Return the input value with proper capitalization
        result = lowercasedTrimmedInput.charAt(0).toUpperCase() + lowercasedTrimmedInput.slice(1);
      }
      // Existing special case for 'EN'/'VN' for any task
      else if (trimmedInput.toUpperCase() === 'EN' || trimmedInput.toUpperCase() === 'VN') {
        result = trimmedInput.toUpperCase();
      }
      // Default behavior: call the API
      else {
        const fullPrompt = `${task.prompt}\n\n---\n\n${inputText}`;
        result = await generateContent(fullPrompt);
      }
      
      setOutputText(result);

      const newHistoryItem: HistoryItem = {
        id: Date.now(),
        inputText: inputText,
        taskLabel: task.label,
      };
      setHistory(prevHistory => [newHistoryItem, ...prevHistory].slice(0, 50));

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, t.errorInputRequired, setHistory]);

  const handleHistoryClick = (item: HistoryItem) => {
    setInputText(item.inputText);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans">
      <div className="container mx-auto max-w-7xl p-4 sm:p-6">
        <Header 
          title={t.headerTitle} 
          description={t.headerDescription} 
          onLanguageToggle={toggleLanguage}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8 mt-8">
          {/* Main Content Column */}
          <main className="md:col-span-2">
            <div className="w-full bg-slate-800/50 border border-slate-700 rounded-xl shadow-lg p-6">
              <label htmlFor="user-input" className="block text-lg font-semibold text-slate-200 mb-3">
                {t.inputLabel}
              </label>
              <textarea
                id="user-input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t.inputPlaceholder}
                className="w-full h-48 p-4 bg-slate-900 border border-slate-600 rounded-lg resize-y focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 text-slate-200 placeholder-slate-500"
                disabled={isLoading}
              />
            </div>

            <div className="mt-6">
              <p className="text-lg font-semibold text-slate-300 mb-4 text-center sm:text-left">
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
          
          {/* History Column */}
          <aside className="mt-8 md:mt-0">
             <HistoryPanel
                history={history}
                onItemClick={handleHistoryClick}
                onClear={handleClearHistory}
                title={t.historyTitle}
                clearButtonText={t.clearHistoryButton}
                placeholderText={t.historyPlaceholder}
             />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default App;
