/**
 * Combines the react-hook-form field's onBlur with an optional external onBlur,
 * preserving both behaviors.
 */
export const mergeBlur =
  <E>(fieldOnBlur: () => void, propOnBlur?: (e: E) => void) =>
  (e: E) => {
    fieldOnBlur();
    propOnBlur?.(e);
  };
