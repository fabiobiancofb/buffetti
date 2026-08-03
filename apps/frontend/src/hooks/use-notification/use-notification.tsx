import type { Notification as NotificationType } from '@buffetti/types';

import { useCallback, useMemo } from 'react';

import { openNotificationHref } from '@/features/notifications/notification-link';
import { showNotification } from '@/utils';

export default function useNotification() {
  const notificationIconUrl = useMemo(
    () => new URL('/dark.svg', globalThis.location.origin).toString(),
    [],
  );
  const notificationSound = useMemo(
    () => new Audio('/notification_sound.mp3'),
    [],
  );

  const openLocalNotification = useCallback(
    (notification: NotificationType) => {
      showNotification('info', {
        autoClose: 5000,
        message: notification.label,
        onClick: () => openNotificationHref(notification),
        style: {
          cursor: 'pointer',
        },
      });

      notificationSound.currentTime = 0;
      notificationSound.play().catch(() => {});
    },
    [notificationSound],
  );

  const openBrowserNotification = useCallback(
    (notification: NotificationType) => {
      if (
        'Notification' in globalThis &&
        Notification.permission === 'granted'
      ) {
        const browserNotification = new Notification('Nuova notifica', {
          body: notification.label,
          badge: notificationIconUrl,
          icon: notificationIconUrl,
          silent: false,
        });

        browserNotification.onclick = () => {
          window.focus();
          openNotificationHref(notification);
          browserNotification.close();
        };
      }
    },
    [notificationIconUrl],
  );

  const sendNotification = useCallback(
    async (notification: NotificationType) => {
      openLocalNotification(notification);

      if (!document.hasFocus() && 'Notification' in globalThis) {
        if (Notification.permission === 'granted') {
          openBrowserNotification(notification);
        } else if (Notification.permission === 'default') {
          const permission = await Notification.requestPermission();
          if (permission === 'granted') {
            openBrowserNotification(notification);
          }
        }
      }
    },
    [openLocalNotification, openBrowserNotification],
  );

  return sendNotification;
}
