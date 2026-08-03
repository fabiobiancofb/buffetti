import { Button, Group, Stack, Text } from '@mantine/core';
import { modals } from '@mantine/modals';
import i18n from 'i18next';
import { ZodError } from 'zod';

const FORM_DRAFT_PREFIX = 'form-draft:';
const MODAL_ID = 'version-conflict';

let isModalOpen = false;

const t = i18n.t as unknown as (key: string) => string;

const isVersionConflictIssue = (issue: ZodError['issues'][number]): boolean => {
  if (!('params' in issue)) return false;

  const { params } = issue;
  return (
    typeof params === 'object' &&
    params !== null &&
    'i18ncode' in params &&
    params.i18ncode === 'version_conflict'
  );
};

export const isVersionConflictError = (error: unknown): error is ZodError =>
  error instanceof ZodError && error.issues.some(isVersionConflictIssue);

const clearCurrentPageFormDrafts = (): void => {
  try {
    const prefix = `${FORM_DRAFT_PREFIX}${globalThis.location.pathname}:`;
    Object.keys(localStorage)
      .filter((key) => key.startsWith(prefix))
      .forEach((key) => localStorage.removeItem(key));
  } catch {
    // Storage access is optional; reloading still fetches the latest record.
  }
};

export const showVersionConflictModal = (): void => {
  if (isModalOpen) return;

  isModalOpen = true;
  modals.open({
    modalId: MODAL_ID,
    title: t('common.versionConflict.title'),
    onClose: () => {
      isModalOpen = false;
    },
    children: (
      <Stack>
        <Text size="md" fw={500} c="textTitle">
          {t('common.versionConflict.message')}
        </Text>
        <Group justify="flex-end">
          <Button variant="default" onClick={() => modals.close(MODAL_ID)}>
            {t('common.cancel')}
          </Button>
          <Button
            onClick={() => {
              clearCurrentPageFormDrafts();
              globalThis.location.reload();
            }}
          >
            {t('common.versionConflict.reload')}
          </Button>
        </Group>
      </Stack>
    ),
  });
};
