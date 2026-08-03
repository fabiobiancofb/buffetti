import { env } from '@config/env.ts';
import { QueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const api = axios.create({
  baseURL: `${env.VITE_API_URL}`,
  withCredentials: true,
});

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 0,
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});
