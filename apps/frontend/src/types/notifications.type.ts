import type { NotificationData } from '@mantine/notifications';

/** Keys for the default notification variants */
export type NotificationVariant = 'success' | 'error' | 'warning' | 'info';

/** Per-variant settings (preset props only, excluding message) */
export type NotificationVariantConfig = Partial<
  Omit<NotificationData, 'message'>
>;
