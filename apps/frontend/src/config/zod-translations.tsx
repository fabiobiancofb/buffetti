import type { TFunction } from 'i18next';

import { useEffect, type PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

type TranslationOptions = Record<string, unknown> & {
  defaultValue?: string;
};

const isNumericType = (type: unknown): boolean =>
  typeof type === 'string' &&
  ['number', 'bigint', 'int', 'date'].includes(type);

const tooSomeContext = (
  exact: boolean | undefined,
  inclusive: boolean | undefined,
  type: unknown,
) => {
  if (exact) {
    return isNumericType(type) ? 'numeric_exact' : 'exact';
  } else if (inclusive) {
    return isNumericType(type) ? 'numeric_inclusive' : 'inclusive';
  } else if (isNumericType(type)) {
    return 'numeric';
  }
};

const getIssuePath = (issue: z.core.$ZodRawIssue): string | undefined => {
  if (
    !('path' in issue) ||
    !Array.isArray(issue.path) ||
    issue.path.length === 0
  ) {
    return undefined;
  }

  return issue.path.map(String).join('.');
};

const createErrorKeys = (
  issue: z.core.$ZodRawIssue,
  ...keys: (string | undefined)[]
): string[] => {
  const fieldPath = getIssuePath(issue);
  // oxlint-disable-next-line unicorn/prefer-native-coercion-functions
  const translations = keys.filter((key): key is string => Boolean(key));

  return [
    ...new Set(
      translations.flatMap((key) =>
        fieldPath
          ? [`error.fields.${fieldPath}.${key}`, `error.${key}`]
          : [`error.${key}`],
      ),
    ),
  ];
};

const translateErrorMessage = (
  t: TFunction,
  keys: string[],
  options: TranslationOptions,
): string => {
  const translate = t as unknown as (
    key: string,
    options?: TranslationOptions,
  ) => string;

  for (const key of keys) {
    const translation = translate(key, {
      ...options,
      defaultValue: '',
    });

    if (translation) {
      return translation;
    }
  }

  return options.defaultValue ?? '';
};

export const createZodErrorMap =
  (t: TFunction): z.ZodErrorMap =>
  (issue: z.core.$ZodRawIssue) => {
    const fieldPath = getIssuePath(issue);

    switch (issue.code) {
      case 'invalid_type': {
        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(issue, 'invalid_type'),
            {
              expected: issue.expected,
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'too_big': {
        const context = tooSomeContext(
          issue.exact,
          issue.inclusive,
          issue.type,
        );

        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(
              issue,
              context ? `too_big_${context}` : undefined,
              'too_big',
            ),
            {
              maximum: issue.maximum,
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'too_small': {
        const context = tooSomeContext(
          issue.exact,
          issue.inclusive,
          issue.type,
        );

        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(
              issue,
              context ? `too_small_${context}` : undefined,
              'too_small',
            ),
            {
              minimum: issue.minimum,
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'invalid_format': {
        const format =
          typeof issue.validation === 'string' ? issue.validation : undefined;

        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(
              issue,
              format ? `invalid_format_${format}` : undefined,
              'invalid_format',
            ),
            {
              format,
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'not_multiple_of': {
        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(issue, 'not_multiple_of'),
            {
              divisor: issue.divisor,
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'unrecognized_keys': {
        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(issue, 'unrecognized_keys'),
            {
              count: issue.keys.length,
              keys: issue.keys.join(', '),
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'invalid_union': {
        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(
              issue,
              issue.discriminator ? 'invalid_union_discriminator' : undefined,
              'invalid_union',
            ),
            {
              discriminator: issue.discriminator,
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'invalid_key': {
        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(
              issue,
              issue.origin ? `invalid_key_${issue.origin}` : undefined,
              'invalid_key',
            ),
            {
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'invalid_element': {
        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(
              issue,
              issue.origin ? `invalid_element_${issue.origin}` : undefined,
              'invalid_element',
            ),
            {
              key: String(issue.key),
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'invalid_value': {
        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(issue, 'invalid_value'),
            {
              count: issue.values.length,
              values: issue.values.join(', '),
              path: fieldPath,
              defaultValue: issue.message,
            },
          ),
        };
      }

      case 'custom': {
        if (!issue.params?.i18ncode) return issue.message;

        return {
          message: translateErrorMessage(
            t,
            createErrorKeys(issue, issue.params.i18ncode),
            {
              ...issue.params,
              path: fieldPath,
              defaultValue: issue.message || issue.params.i18ncode,
              i18ncode: undefined,
            },
          ),
        };
      }
    }
  };

export const ZodTranslation = ({ children }: PropsWithChildren) => {
  const { t } = useTranslation();

  useEffect(() => {
    z.config({
      customError: createZodErrorMap(t),
    });
  }, [t]);

  return children;
};
