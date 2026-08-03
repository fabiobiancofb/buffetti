import type GeneralSetting from '@buffetti/types/general-setting/type';

export interface MissingSettings {
  type: 'missing-general-settings';
  keys: (keyof GeneralSetting)[];
}

// oxlint-disable-next-line typescript/no-explicit-any
const isMissingSettings = (value: any): value is MissingSettings =>
  typeof value === 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  'type' in value &&
  value.type === 'missing-general-settings';

/**
 * Parse `MissingSettings` from a raw value.
 * Accepts a JSON string or an already-parsed object.
 * Returns the validated `MissingSettings` or `undefined`.
 */
// oxlint-disable-next-line typescript/no-explicit-any
export default (value: any): MissingSettings | undefined => {
  switch (typeof value) {
    // oxlint-disable-next-line unicorn/switch-case-braces
    case 'string':
      try {
        const newValue = JSON.parse(value);
        if (isMissingSettings(newValue)) return newValue;
      } catch {}
      break;
    // oxlint-disable-next-line unicorn/switch-case-braces
    case 'object':
      if (isMissingSettings(value)) return value;
      break;
  }
};
