import {
  INACTIVITY_DETECTOR_CHECK_INTERVAL,
  INACTIVITY_DETECTOR_TIME_THRESHOLD,
} from '@constants/inactivity-detector.ts';
import { Button, Group, Stack, Text } from '@mantine/core';
import { modals } from '@mantine/modals';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const MODAL_ID = 'inactivity-reload';

/** Events that count as user activity on the page. */
const ACTIVITY_EVENTS = [
  'mousemove',
  'mousedown',
  'keydown',
  'scroll',
  'touchstart',
  'wheel',
] as const;

/**
 * Shows a blocking modal asking to reload the page after the user has been
 * inactive for a given time threshold. Time spent with the tab in background
 * counts as inactivity too.
 * @param timeThreshold - The time threshold in minutes
 * @returns true once the user has been inactive for the given time threshold
 */
export default function useInactivityDetector(
  timeThreshold = INACTIVITY_DETECTOR_TIME_THRESHOLD,
) {
  const { t } = useTranslation();
  const [isInactive, setIsInactive] = useState(false);
  const lastActivityAt = useRef(Date.now());

  useEffect(() => {
    if (isInactive) return;

    const thresholdMs = timeThreshold * 60 * 1000;

    const handleActivity = () => {
      lastActivityAt.current = Date.now();
    };

    const checkInactivity = () => {
      if (Date.now() - lastActivityAt.current < thresholdMs) return;

      setIsInactive(true);
      // The blocking modal must be the only one on screen
      modals.closeAll();
      modals.open({
        modalId: MODAL_ID,
        title: (
          <Text size="sm" fw={600} c="textTitle">
            {t('common.inactivityReload.title')}
          </Text>
        ),
        withCloseButton: false,
        closeOnClickOutside: false,
        closeOnEscape: false,
        children: (
          <Stack>
            <Text size="sm">
              {t('common.inactivityReload.message', { minutes: timeThreshold })}
            </Text>
            <Group justify="flex-end">
              <Button onClick={() => globalThis.location.reload()}>
                {t('common.inactivityReload.reload')}
              </Button>
            </Group>
          </Stack>
        ),
      });
    };

    // Browsers throttle timers on hidden tabs: re-check as soon as we are back
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') checkInactivity();
    };

    for (const event of ACTIVITY_EVENTS) {
      document.addEventListener(event, handleActivity, { passive: true });
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);
    const interval = setInterval(
      checkInactivity,
      INACTIVITY_DETECTOR_CHECK_INTERVAL * 1000,
    );

    return () => {
      clearInterval(interval);
      for (const event of ACTIVITY_EVENTS) {
        document.removeEventListener(event, handleActivity);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [timeThreshold, isInactive, t]);

  return isInactive;
}
