import hasLowercaseChar from '@buffetti/types/validators/has-lowercase-char';
import hasNumber from '@buffetti/types/validators/has-number';
import hasSpecialChar from '@buffetti/types/validators/has-special-char';
import hasUppercaseChar from '@buffetti/types/validators/has-uppercase-char';

import { type PasswordValidationFields } from './password-checklist.type';

/**
 * Validates a password based on various criteria such as the inclusion of numbers,
 * lowercase characters, uppercase characters, special characters, and minimum length.
 */
export default function passwordValidation(
  value: string,
): Record<PasswordValidationFields, boolean> {
  return {
    number: hasNumber(value),
    lowercaseChar: hasLowercaseChar(value),
    uppercaseChar: hasUppercaseChar(value),
    specialChar: hasSpecialChar(value),
    minLength: value.length > 7,
  };
}
