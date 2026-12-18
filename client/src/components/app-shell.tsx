import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

/**
 * 离线版应用外壳：替代平台 AppContainer（不依赖登录 / 权限接口 / 埋点）。
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  },
});

export const AppShell = ({ children }: { children: React.ReactNode }) => {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};
