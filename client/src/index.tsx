import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';

import { AppShell } from './components/app-shell';

import RoutesComponent from './app.tsx';
import './index.css';
import { createPortal } from 'react-dom';
import { Toaster } from '@client/src/components/ui/sonner';

const CLIENT_BASE_PATH = '/';

const MainApp = () => {
  return (
    <BrowserRouter basename={CLIENT_BASE_PATH}>
      <AppShell>
        <ErrorBoundary
          fallbackRender={({ error, resetErrorBoundary }) => (
            <div style={{ padding: 24 }}>
              <h2>页面渲染出错</h2>
              <pre style={{ whiteSpace: 'pre-wrap', color: '#b91c1c' }}>
                {(error as Error)?.message}
              </pre>
              <button onClick={resetErrorBoundary}>重试</button>
            </div>
          )}
        >
          <RoutesComponent />
          {createPortal(<Toaster />, document.body)}
        </ErrorBoundary>
      </AppShell>
    </BrowserRouter>
  );
};

createRoot(document.getElementById('root')!).render(<MainApp />);
