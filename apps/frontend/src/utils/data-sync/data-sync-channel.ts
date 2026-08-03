export interface MutationSyncEvent {
  type: 'mutation';
  method: string;
  path: string;
  timestamp: number;
}

// Dedicated channel for cross-tab write synchronization, separate from the
// broadcastQueryClient channel ('buffetti-query-cache'). BroadcastChannel does not
// deliver to the sender: the acting tab invalidates locally, while this notifies
// the other tabs.
const channel =
  typeof BroadcastChannel !== 'undefined'
    ? new BroadcastChannel('buffetti-data-sync')
    : null;

export const publishMutation = (method: string, path: string): void => {
  channel?.postMessage({
    type: 'mutation',
    method,
    path,
    timestamp: Date.now(),
  } satisfies MutationSyncEvent);
};

export const subscribeMutation = (
  handler: (event: MutationSyncEvent) => void,
): (() => void) => {
  if (!channel) return () => {};
  const listener = (event: MessageEvent<MutationSyncEvent>) =>
    handler(event.data);
  channel.addEventListener('message', listener);
  return () => channel.removeEventListener('message', listener);
};
