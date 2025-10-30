
import React from 'react';

export type TaskType = 'summarize' | 'translate' | 'explain' | 'keywords' | 'code';

export interface Task {
  type: TaskType;
  label: string;
  prompt: string;
  // Fix: Use React.ReactElement instead of JSX.Element to resolve namespace error.
  icon: React.ReactElement;
}

export interface HistoryItem {
  id: number;
  inputText: string;
  taskLabel: string;
}
