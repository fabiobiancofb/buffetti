export interface PasswordValidatorProps {
  value: string;
}

export type PasswordValidationFields =
  | 'number'
  | 'lowercaseChar'
  | 'uppercaseChar'
  | 'specialChar'
  | 'minLength';
