import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import App from './App';
import './styles/index.scss';

const client = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1, // Делаем один повторный запрос при ошибках
      refetchOnWindowFocus: false, // Отключаем автоматическое обновление данных при фокусе окна, чтобы избежать лишних запросов при переключении между вкладками
      throwOnError: true,
    },
    mutations: {
      retry: 1, // Делаем один повторный запрос при ошибках
      throwOnError: true,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={client}>
      <App />
    </QueryClientProvider>
  </StrictMode>
);
