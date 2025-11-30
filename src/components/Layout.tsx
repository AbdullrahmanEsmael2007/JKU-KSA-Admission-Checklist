import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        backgroundColor: 'white',
        borderBottom: '1px solid var(--color-border)',
        padding: '1.5rem 0',
        boxShadow: 'var(--shadow-sm)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>
            JKU CS <span style={{ color: 'var(--color-text)', fontWeight: 400 }}>Application Tracker</span>
          </h1>
          <a
            href="https://www.jku.at/en"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: '0.9rem', fontWeight: 600 }}
          >
            jku.at ↗
          </a>
        </div>
      </header>

      <main className="container" style={{ flex: 1, padding: '2rem 1rem' }}>
        {children}
      </main>

      <footer style={{
        backgroundColor: 'white',
        borderTop: '1px solid var(--color-border)',
        padding: '2rem 0',
        marginTop: 'auto',
        textAlign: 'center',
        color: 'var(--color-text-muted)',
        fontSize: '0.9rem'
      }}>
        <div className="container">
          <p>© {new Date().getFullYear()} Personal Application Tracker. Not affiliated with JKU.</p>
          <p style={{ marginTop: '0.5rem' }}>
            <a href="https://www.jku.at/en/degree-programs/types-of-degree-programs/bachelors-degree-programs/ba-computer-science/" target="_blank" rel="noopener noreferrer">
              Bachelor Computer Science
            </a>
            {' • '}
            <a href="https://account.jku.at" target="_blank" rel="noopener noreferrer">
              MyAdmission
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};
