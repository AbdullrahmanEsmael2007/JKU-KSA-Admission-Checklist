import React from 'react';

export const Timeline: React.FC = () => {
  const events = [
    { date: 'Today', title: 'Start Application', status: 'current' },
    { date: 'July', title: 'Apply Early', status: 'upcoming' },
    { date: 'Sept 5', title: 'Application Deadline (WS)', status: 'warning' },
    { date: 'Oct 1', title: 'Semester Start', status: 'upcoming' }
  ];

  return (
    <div style={{
      backgroundColor: 'white',
      padding: '1.5rem',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-sm)',
      marginBottom: '2rem'
    }}>
      <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary-dark)' }}>Key Timeline</h3>
      <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {events.map((event, index) => (
          <div key={index} style={{
            minWidth: '140px',
            padding: '1rem',
            backgroundColor: event.status === 'warning' ? '#fff3cd' : 'var(--color-background)',
            border: event.status === 'warning' ? '1px solid #ffeeba' : '1px solid var(--color-border)',
            borderRadius: 'var(--radius-sm)',
            flex: 1
          }}>
            <div style={{
              fontSize: '0.875rem',
              fontWeight: 600,
              color: event.status === 'warning' ? '#856404' : 'var(--color-text-muted)',
              marginBottom: '0.25rem'
            }}>
              {event.date}
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{event.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
