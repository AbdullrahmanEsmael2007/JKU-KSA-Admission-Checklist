import React from 'react';
import type { Task } from '../types';

interface ChecklistItemProps {
  task: Task;
  isChecked: boolean;
  onToggle: (id: string) => void;
  isSubtask?: boolean;
}

export const ChecklistItem: React.FC<ChecklistItemProps> = ({ task, isChecked, onToggle, isSubtask = false }) => {
  return (
    <div style={{
      marginBottom: '1rem',
      paddingLeft: isSubtask ? '2rem' : '0',
      opacity: isChecked ? 0.7 : 1,
      transition: 'opacity 0.2s'
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
        <div style={{ paddingTop: '0.25rem' }}>
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => onToggle(task.id)}
            style={{
              width: '1.25rem',
              height: '1.25rem',
              cursor: 'pointer',
              accentColor: 'var(--color-primary)'
            }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <h4 style={{
            fontSize: isSubtask ? '1rem' : '1.1rem',
            fontWeight: isSubtask ? 500 : 600,
            marginBottom: '0.25rem',
            textDecoration: isChecked ? 'line-through' : 'none',
            color: isChecked ? 'var(--color-text-muted)' : 'var(--color-text)'
          }}>
            {task.title}
          </h4>
          {task.description && (
            <p style={{
              fontSize: '0.9rem',
              color: 'var(--color-text-muted)',
              marginBottom: '0.5rem',
              lineHeight: 1.4
            }}>
              {task.description}
            </p>
          )}
          {task.links && task.links.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.85rem' }}>
              {task.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    color: 'var(--color-primary)',
                    fontWeight: 500
                  }}
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
