import type {
  ComboboxData,
  MultiSelectProps,
  NumberInputProps,
  PasswordInputProps,
  SelectProps,
  SwitchProps,
  TextareaProps,
  TextInputProps,
} from '@mantine/core';
import type { TimeInputProps } from '@mantine/dates';
import type {
  Control,
  FieldPath,
  FieldValues,
  PathValue,
} from 'react-hook-form';

import type { ApiQueryCall } from '@/types/api/api-call.type';

import type { AsyncMultiSelectProps } from '../async-multi-select';
import type { AsyncSelectProps } from '../async-select';
import type { DateInputProps } from '../date-input/date-input';

interface BaseFieldProps<TForm extends FieldValues> {
  control: Control<TForm>;
  name: FieldPath<TForm>;
  label?: string;
  disabled?: boolean;
}

type TextFieldProps<TForm extends FieldValues> = BaseFieldProps<TForm> & {
  type: 'text';
  placeholder?: string;
  textInputProps?: Omit<
    TextInputProps,
    'value' | 'name' | 'error' | 'label' | 'placeholder'
  >;
};

type PasswordFieldProps<TForm extends FieldValues> = BaseFieldProps<TForm> & {
  type: 'password';
  placeholder?: string;
  passwordInputProps?: Omit<
    PasswordInputProps,
    'value' | 'name' | 'error' | 'label' | 'placeholder'
  >;
};

type SelectFieldProps<TForm extends FieldValues> = BaseFieldProps<TForm> & {
  type: 'select';
  placeholder?: string;
  data: NonNullable<SelectProps['data']>;
  clearable?: boolean;
  selectProps?: Omit<
    SelectProps,
    'value' | 'name' | 'error' | 'label' | 'placeholder' | 'data' | 'clearable'
  >;
};

type AsyncSelectFieldProps<
  TForm extends FieldValues,
  TCall extends ApiQueryCall,
> = BaseFieldProps<TForm> & {
  type: 'async-select';
  placeholder?: string;
  clearable?: boolean;
  asyncSelectProps: Omit<
    AsyncSelectProps<TCall>,
    'value' | 'name' | 'error' | 'label' | 'placeholder' | 'data' | 'clearable'
  >;
};
type AsyncMultiSelectFieldProps<
  TForm extends FieldValues,
  TCall extends ApiQueryCall,
> = BaseFieldProps<TForm> & {
  type: 'async-multi-select';
  placeholder?: string;
  clearable?: boolean;
  asyncMultiSelectProps: Omit<
    AsyncMultiSelectProps<TCall>,
    'value' | 'name' | 'error' | 'label' | 'placeholder' | 'data' | 'clearable'
  >;
};

type SwitchFieldProps<TForm extends FieldValues> = BaseFieldProps<TForm> & {
  type: 'switch';
  switchProps?: Omit<
    SwitchProps,
    'value' | 'name' | 'error' | 'label' | 'checked'
  >;
};

type NumberInputFieldProps<TForm extends FieldValues> =
  BaseFieldProps<TForm> & {
    type: 'number-input';
    numberInputProps?: Omit<
      NumberInputProps,
      'value' | 'name' | 'error' | 'label' | 'placeholder' | 'onChange'
    >;
  };

type TextareaFieldProps<TForm extends FieldValues> = BaseFieldProps<TForm> & {
  type: 'textarea';
  textareaProps?: Omit<
    TextareaProps,
    'value' | 'name' | 'error' | 'label' | 'placeholder'
  >;
};

type DateInputFieldProps<TForm extends FieldValues> = BaseFieldProps<TForm> & {
  type: 'date-input';
  placeholder?: string;
  dateInputProps?: Omit<
    DateInputProps,
    'value' | 'name' | 'error' | 'label' | 'placeholder' | 'onChange'
  >;
};

type TimePickerInputFieldProps<TForm extends FieldValues> =
  BaseFieldProps<TForm> & {
    type: 'time-picker';
    placeholder?: string;
    timePickerInputProps?: Omit<
      TimeInputProps,
      'value' | 'name' | 'error' | 'label' | 'placeholder'
    >;
  };

export type MultiSelectFieldProps<TForm extends FieldValues> =
  BaseFieldProps<TForm> & {
    type: 'multi-select';
    data: ComboboxData;
    clearable?: boolean;
    placeholder?: string;
    multiSelectProps?: Omit<
      MultiSelectProps,
      | 'value'
      | 'name'
      | 'error'
      | 'label'
      | 'placeholder'
      | 'data'
      | 'clearable'
    >;
    valueExtractor?: (
      formValue: PathValue<TForm, FieldPath<TForm>>,
    ) => string[];
    onChangeFormatter?: (
      mantineValue: string[],
      currentFormValue: PathValue<TForm, FieldPath<TForm>>,
    ) => PathValue<TForm, FieldPath<TForm>>;
  };

export type FormFieldProps<
  TForm extends FieldValues,
  TCall extends ApiQueryCall,
> =
  | TextFieldProps<TForm>
  | PasswordFieldProps<TForm>
  | SelectFieldProps<TForm>
  | SwitchFieldProps<TForm>
  | NumberInputFieldProps<TForm>
  | TextareaFieldProps<TForm>
  | MultiSelectFieldProps<TForm>
  | DateInputFieldProps<TForm>
  | TimePickerInputFieldProps<TForm>
  | AsyncSelectFieldProps<TForm, TCall>
  | AsyncMultiSelectFieldProps<TForm, TCall>;
