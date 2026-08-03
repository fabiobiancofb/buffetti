import { useContext } from 'react';

import { SocketContext } from '@/contexts/socket/socket-context';

/**
 * Custom hook for accessing WebSocket functionality.
 * Provides access to react-use-websocket functions.
 */
const useSocket = () => {
  const context = useContext(SocketContext);

  if (context == null) {
    throw new Error('useSocket must be used within a SocketProvider');
  }

  return context;
};

export default useSocket;
