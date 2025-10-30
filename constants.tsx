
import React from 'react';
import type { Task } from './types';

const SummarizeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>;
const TranslateIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m4 0h6L19 7l-2 2m-2-4v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm5 2h2" /></svg>;
const ExplainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const KeywordsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7h2a5 5 0 015 5v2a5 5 0 01-5 5h-2m-6 0H7a5 5 0 01-5-5v-2a5 5 0 015-5h2m-6 0V7a2 2 0 012-2h2v2H9v2m10 0V7a2 2 0 00-2-2h-2v2h2v2" /></svg>;
const CodeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>;

export const TASKS: Task[] = [
  {
    type: 'summarize',
    label: 'Summarize',
    prompt: 'Provide a concise summary of the following text:',
    icon: <SummarizeIcon />
  },
  {
    type: 'translate',
    label: 'To French',
    prompt: 'Translate the following text into fluent, natural-sounding French:',
    icon: <TranslateIcon />
  },
  {
    type: 'explain',
    label: 'Explain (ELI5)',
    prompt: 'Explain the following concept like I\'m 5 years old:',
    icon: <ExplainIcon />
  },
  {
    type: 'keywords',
    label: 'Keywords',
    prompt: 'Extract the main keywords and key phrases from the following text. Present them as a comma-separated list:',
    icon: <KeywordsIcon />
  },
  {
    type: 'code',
    label: 'Python Code',
    prompt: 'Based on the following description, generate a complete, well-commented Python code snippet to accomplish the task. Only provide the code, without any extra explanation before or after the code block.',
    icon: <CodeIcon />
  },
];
