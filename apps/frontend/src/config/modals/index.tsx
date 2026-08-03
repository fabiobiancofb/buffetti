import type { PropsWithChildren } from 'react';

import { ModalsProvider as MantineModalsProvider } from '@mantine/modals';
import { useTranslation } from 'react-i18next';

import ModalTest from '../variants/modal-test';

const modals = {
  test: ModalTest,
};

declare module '@mantine/modals' {
  interface MantineModalsOverride {
    modals: typeof modals;
  }
}

const ModalsProvider = ({ children }: PropsWithChildren) => {
  const { t } = useTranslation();
  return (
    <MantineModalsProvider
      labels={{
        cancel: t('common.cancel'),
        confirm: t('common.confirm'),
      }}
      modals={modals}
    >
      {children}
    </MantineModalsProvider>
  );
};

export default ModalsProvider;
