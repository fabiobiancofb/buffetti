import type { ContextModalProps } from '@mantine/modals';

import { Button, Text } from '@mantine/core';

const ModalTest = ({
  innerProps,
  context,
  id,
}: ContextModalProps<{ modalBody: string }>) => (
  <>
    <Text size="sm">{JSON.stringify(innerProps.modalBody)}</Text>
    <Button
      fullWidth
      mt="md"
      onClick={() => {
        context.closeModal(id);
      }}
    >
      Close modal
    </Button>
  </>
);

export default ModalTest;
