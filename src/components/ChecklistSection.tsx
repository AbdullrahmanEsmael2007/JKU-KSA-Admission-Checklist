import React, { useState } from 'react';
import type { Section } from '../types';
import { ChecklistItem } from './ChecklistItem';

interface ChecklistSectionProps {
  section: Section;
  checkedItems: { [key: string]: boolean };
  onToggle: (id: string) => void;
}

export const ChecklistSection: React.FC<ChecklistSectionProps> = ({ section, checkedItems, onToggle }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const completedCount = section.tasks.reduce((acc, task) => {
    let completed = acc;
    if (checkedItems[task.id]) completed++;
    if (task.subtasks) {
      completed += task.subtasks.filter(st => checkedItems[st.id]).length;
    }
    return completed;
  }, 0);

  const totalCount = section.tasks.reduce((acc, task) => {
    let total = acc + 1;
    if (task.subtasks) total += task.subtasks.length;
    return total;
  }, 0);

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-sm)',
      marginBottom: '1.5rem',
      overflow: 'hidden',
      border: '1px solid var(--color-border)'
    }}>
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          padding: '1.25rem',
          backgroundColor: 'var(--color-surface)',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: isExpanded ? '1px solid var(--color-border)' : 'none'
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary-dark)', marginBottom: '0.25rem' }}>
            {section.title}
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{section.description}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{
            display: 'inline-block',
            padding: '0.25rem 0.75rem',
            backgroundColor: completedCount === totalCount ? 'var(--color-success)' : '#e9ecef',
            color: completedCount === totalCount ? 'white' : 'var(--color-text)',
            borderRadius: 'var(--radius-lg)',
            fontSize: '0.85rem',
            fontWeight: 600
          }}>
            {completedCount} / {totalCount}
          </span>
        </div>
      </div>

      {isExpanded && (
        <div style={{ padding: '1.5rem' }}>
          {section.tasks.map(task => (
            <div key={task.id}>
              <ChecklistItem
                task={task}
                isChecked={!!checkedItems[task.id]}
                onToggle={onToggle}
              />
              {task.subtasks && task.subtasks.map(subtask => (
                <ChecklistItem
                  key={subtask.id}
                  task={subtask}
                  isChecked={!!checkedItems[subtask.id]}
                  onToggle={onToggle}
                  isSubtask={true}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
