import { Group, Stack, Text } from '@mantine/core';
import { IconCheck, IconMinus } from '@tabler/icons-react';
import { memo, useMemo } from 'react';

import type {
  PasswordValidationFields,
  PasswordValidatorProps,
} from './password-checklist.type';

import passwordValidation from './password-validation';

const REQUIREMENT_LABELS: Record<PasswordValidationFields, string> = {
  number: 'Almeno un numero',
  lowercaseChar: 'Almeno una lettera minuscola',
  uppercaseChar: 'Almeno una lettera maiuscola',
  specialChar: 'Almeno un carattere speciale',
  minLength: 'Almeno 8 caratteri',
};

const PasswordChecklist = ({ value }: PasswordValidatorProps) => {
  const requirements = useMemo(() => passwordValidation(value), [value]);

  return (
    <Stack gap="xs" mt="sm">
      {(Object.keys(REQUIREMENT_LABELS) as PasswordValidationFields[]).map(
        (field) => {
          const isValid = requirements[field];

          return (
            <Group key={`password-checklist-${field}`} gap="xs">
              {isValid ? (
                <IconCheck
                  size={12}
                  style={{
                    color: 'var(--mantine-color-textSuccess-0)',
                  }}
                />
              ) : (
                <IconMinus
                  size={12}
                  style={{
                    color: 'var(--mantine-color-textError-0)',
                  }}
                />
              )}

              <Text c={isValid ? 'textDefault' : 'textDimmed'} size="xs">
                {REQUIREMENT_LABELS[field]}
              </Text>
            </Group>
          );
        },
      )}
    </Stack>
  );
};
export default memo(PasswordChecklist);
