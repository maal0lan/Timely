// TypeScript version of todo types and function contracts
interface Task {
  text: string;
  date?: string;
  time?: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  notes?: string;
}

// Contracts (for reference, this file is informational)
declare const addTaskFromUI: (text: string, date?: string, time?: string, priority?: Task['priority']) => void;
declare const toggleComplete: (index: number) => void;
declare const editTask: (index: number, newText: string) => void;
declare const clearCompleted: () => void;
declare const searchTasks: (query: string) => void;

export {};
