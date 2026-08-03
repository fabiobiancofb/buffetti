import type { NotifyMessageEvent } from '@buffetti/types';

export interface MaintenanceMessageEvent {
  action: 'maintenance';
  status: 'true' | 'false';
}

export type SocketMessageEvent = NotifyMessageEvent | MaintenanceMessageEvent;
