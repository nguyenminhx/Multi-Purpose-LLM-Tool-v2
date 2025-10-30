// Fix: Add React import to bring JSX namespace into scope.
import React from 'react';

export type TaskType = 'summarize' | 'translate' | 'explain' | 'keywords' | 'code';

export interface Task {
  type: TaskType;
  label: string;
  prompt: string;
  icon: JSX.Element;
}