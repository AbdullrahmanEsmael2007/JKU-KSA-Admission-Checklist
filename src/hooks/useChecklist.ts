import { useState, useEffect } from 'react';
import type { ChecklistState } from '../types';

const STORAGE_KEY = 'jku-checklist-state';

export function useChecklist() {
  const [checkedItems, setCheckedItems] = useState<ChecklistState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedItems));
  }, [checkedItems]);

  const toggleTask = (taskId: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const isChecked = (taskId: string) => !!checkedItems[taskId];

  const calculateProgress = (totalTasks: number, taskIds: string[]) => {
    if (totalTasks === 0) return 0;
    const completedCount = taskIds.filter(id => checkedItems[id]).length;
    return Math.round((completedCount / totalTasks) * 100);
  };

  return {
    checkedItems,
    toggleTask,
    isChecked,
    calculateProgress
  };
}
