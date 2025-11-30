import React from 'react';

interface ProgressBarProps {
  progress: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>Overall Progress</span>
        <span style={{ fontWeight: 600 }}>{progress}%</span>
      </div>
      <div style={{
        height: '12px',
        backgroundColor: '#e9ecef',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden'
      }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          backgroundColor: 'var(--color-primary)',
          transition: 'width 0.5s ease-in-out',
          borderRadius: 'var(--radius-lg)'
        }} />
      </div>
    </div>
  );
};
