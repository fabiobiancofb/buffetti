import type {
  NotificationVariant,
  NotificationVariantConfig,
} from '@/types/notifications.type';
/** Default settings by notification type. Edit here to change colors, titles, and icons. */
export const NOTIFICATION_VARIANTS: Record<
  NotificationVariant,
  NotificationVariantConfig
> = {
  success: {
    color: 'bgSuccessFilled',
  },
  error: {
    color: 'bgErrorFilled',
    // icon: <IconAlertHexagon size={30} color="red" />,
  },
  warning: {
    color: 'bgWarningFilled',
  },
  info: {
    color: 'bgInfoFilled',
  },
};
