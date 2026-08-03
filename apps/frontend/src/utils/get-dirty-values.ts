import type { FieldPath, FieldValues, FormState } from 'react-hook-form';

const getDirtyValues = <
  T extends FieldValues,
  TDirtyFields extends FormState<T>['dirtyFields'],
>(
  dirtyFields: TDirtyFields,
  values: T,
  omitKeys?: FieldPath<T>[],
): Partial<T> => {
  const dirtyValues = Object.keys(dirtyFields).reduce((prev, key) => {
    if (omitKeys != null && omitKeys.includes(key as FieldPath<T>)) {
      return prev;
    }
    const value = dirtyFields[key as keyof TDirtyFields];
    if (!value) {
      return prev;
    }
    const isObject = typeof value === 'object';
    const isArray = Array.isArray(value);
    const nestedValue =
      isObject && !isArray
        ? getDirtyValues(value, values[key as keyof T])
        : values[key];
    return { ...prev, [key]: isArray ? values[key] : nestedValue };
  }, {} as Partial<T>);
  return dirtyValues;
};

export default getDirtyValues;
