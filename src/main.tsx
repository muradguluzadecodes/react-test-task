import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { App } from './App';
import { store } from './app/store';
import './styles/global.scss';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './app/queryClient';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

createRoot(container).render(
  <React.StrictMode>
   <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <App />
    </Provider>
   </QueryClientProvider>
  </React.StrictMode>,
);
