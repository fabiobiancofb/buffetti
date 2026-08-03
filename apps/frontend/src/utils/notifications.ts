import { notifications, type NotificationData } from '@mantine/notifications';

import type { NotificationVariant } from '@/types/notifications.type';

import { NOTIFICATION_VARIANTS } from '@/config/notifications';

type NotificationOptions = Pick<NotificationData, 'message'> &
  Partial<Omit<NotificationData, 'message'>>;

export const showNotification = (
  type: NotificationVariant,
  options: NotificationOptions,
): string => {
  const preset = NOTIFICATION_VARIANTS[type];
  return notifications.show({
    ...preset,
    ...options,
  });
};

export const hideNotification = (id: string): void => {
  notifications.hide(id);
};
