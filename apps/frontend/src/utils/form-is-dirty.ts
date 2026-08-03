import type { FieldValues, FormState } from 'react-hook-form';

const formIsDirty = <TValues extends FieldValues>(
  dirtyFields: FormState<TValues>['dirtyFields'],
) => Object.keys(dirtyFields).length > 0;

export default formIsDirty;
