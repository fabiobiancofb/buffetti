import {
  memo,
  type PropsWithChildren,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { io } from 'socket.io-client';

import type { SocketMessageEvent } from '@/types/socket';

import { env } from '@/config/env';
import useNotification from '@/hooks/use-notification';
import { useAuth } from '@/store/auth/auth.store';

import { SocketContext } from './socket-context';

const SocketProvider = ({ children }: PropsWithChildren) => {
  const userId = useAuth((state) => state.user?.id);
  const [lastEvent, setLastEvent] = useState<SocketMessageEvent | null>(null);
  const openNotification = useNotification();
  const socket = useMemo(
    () =>
      io(env.VITE_WS_URL, {
        autoConnect: false,
        reconnectionAttempts: 2,
        path: '/ws',
        transports: ['polling', 'websocket'],
        withCredentials: true,
      }),
    [],
  );

  const contextValue = useMemo(
    () => ({
      socket,
      lastEvent,
    }),
    [socket, lastEvent],
  );

  useEffect(() => {
    if (userId && !socket.connected) {
      socket.connect();
    }
  }, [userId, socket]);

  useEffect(() => {
    socket.on('connect', () => console.info('Socket connected'));
    socket.on('connect_error', (err) => console.error('Socket error:', err));

    socket.on('message', (event: SocketMessageEvent) => {
      setLastEvent(event);

      if (event.action === 'notify') {
        console.info('Notifica ricevuta', event.notification);
        openNotification(event.notification);
      }
    });

    return () => {
      socket.off('connect');
      socket.off('connect_error');
      socket.off('message');
    };
  }, [socket, openNotification]);

  return (
    <SocketContext.Provider value={contextValue}>
      {children}
    </SocketContext.Provider>
  );
};

export default memo(SocketProvider);
