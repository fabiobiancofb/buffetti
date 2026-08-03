import type { Socket } from 'socket.io-client';

import { createContext } from 'react';

import type { SocketMessageEvent } from '@/types/socket';

interface SocketContextValue {
  socket: Socket | null;
  lastEvent: SocketMessageEvent | null;
}

export const SocketContext = createContext<SocketContextValue | undefined>(
  undefined,
);
