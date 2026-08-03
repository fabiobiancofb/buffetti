// oxlint-disable max-lines
import {
  MultiSelect,
  NumberInput,
  PasswordInput,
  Select,
  Switch,
  Textarea,
  TextInput,
} from '@mantine/core';
import { TimeInput } from '@mantine/dates';
import { Controller, type FieldValues } from 'react-hook-form';

import type { ApiQueryCall } from '@/types/api/api-call.type';

import { LABEL_PROPS } from '@/constants/input-style';
import { mergeBlur } from '@/constants/merge-blur';

import type { FormFieldProps } from './form-field.type';

import AsyncMultiSelect from '../async-multi-select';
import AsyncSelect from '../async-select';
import DateInput from '../date-input/date-input';

function FormField<TForm extends FieldValues, TCall extends ApiQueryCall>(
  props: FormFieldProps<TForm, TCall>,
) {
  return (
    <Controller
      control={props.control}
      name={props.name}
      render={({ field, fieldState }) => {
        const error = fieldState.error?.message;

        if (props.type === 'date-input') {
          const {
            label,
            placeholder,
            disabled = false,
            dateInputProps,
          } = props;

          return (
            <DateInput
              {...dateInputProps}
              name={field.name}
              label={label}
              placeholder={placeholder}
              disabled={field.disabled || disabled}
              error={error}
              value={field.value}
              onChange={(date) => {
                field.onChange(date);
              }}
              labelProps={LABEL_PROPS}
              onBlur={mergeBlur(field.onBlur, dateInputProps?.onBlur)}
            />
          );
        }

        if (props.type === 'time-picker') {
          const { label, timePickerInputProps, disabled = false } = props;

          return (
            <TimeInput
              ref={field.ref}
              name={field.name}
              label={label}
              value={field.value ?? ''}
              disabled={field.disabled || disabled}
              labelProps={LABEL_PROPS}
              error={error}
              {...timePickerInputProps}
              onBlur={mergeBlur(field.onBlur, timePickerInputProps?.onBlur)}
              onChange={(event) => {
                const val = event.currentTarget.value;

                if (val) {
                  field.onChange(val.slice(0, 5));
                } else {
                  field.onChange(val);
                }
              }}
            />
          );
        }

        if (props.type === 'text') {
          const {
            placeholder,
            label,
            textInputProps,
            disabled = false,
          } = props;

          return (
            <TextInput
              ref={field.ref}
              name={field.name}
              label={label}
              placeholder={placeholder}
              disabled={field.disabled || disabled}
              value={field.value ?? ''}
              labelProps={LABEL_PROPS}
              onChange={(event) => {
                field.onChange(event.currentTarget.value);
              }}
              error={error}
              {...textInputProps}
              onBlur={mergeBlur(field.onBlur, textInputProps?.onBlur)}
            />
          );
        }

        if (props.type === 'password') {
          const {
            placeholder,
            label,
            passwordInputProps,
            disabled = false,
          } = props;
          return (
            <PasswordInput
              ref={field.ref}
              name={field.name}
              label={label}
              placeholder={placeholder}
              disabled={field.disabled || disabled}
              value={field.value ?? ''}
              labelProps={LABEL_PROPS}
              onChange={(event) => {
                field.onChange(event.currentTarget.value);
              }}
              error={error}
              {...passwordInputProps}
              onBlur={mergeBlur(field.onBlur, passwordInputProps?.onBlur)}
            />
          );
        }

        if (props.type === 'select') {
          const {
            data,
            clearable = true,
            selectProps,
            placeholder,
            disabled = false,
            label,
          } = props;
          return (
            <Select
              ref={field.ref}
              name={field.name}
              data={data}
              clearable={clearable}
              error={error}
              value={field.value ?? null}
              onChange={(value) => {
                field.onChange(value);
              }}
              placeholder={placeholder}
              disabled={field.disabled || disabled}
              label={label}
              labelProps={LABEL_PROPS}
              {...selectProps}
              onBlur={mergeBlur(field.onBlur, selectProps?.onBlur)}
            />
          );
        }

        if (props.type === 'async-select') {
          const {
            clearable = true,
            asyncSelectProps,
            placeholder,
            disabled = false,
            label,
          } = props;

          return (
            <AsyncSelect
              ref={field.ref}
              name={field.name}
              clearable={clearable}
              error={error}
              value={field.value ? String(field.value) : null}
              placeholder={placeholder}
              disabled={field.disabled || disabled}
              label={label}
              labelProps={LABEL_PROPS}
              {...asyncSelectProps}
              onChange={(value, option) => {
                const parsedValue = value ? Number(value) : undefined;
                field.onChange(parsedValue);
                if (asyncSelectProps?.onChange) {
                  asyncSelectProps.onChange(value, option);
                }
              }}
              onBlur={mergeBlur(field.onBlur, asyncSelectProps?.onBlur)}
            />
          );
        }

        if (props.type === 'async-multi-select') {
          const {
            clearable = true,
            asyncMultiSelectProps,
            placeholder,
            disabled = false,
            label,
          } = props;
          return (
            <AsyncMultiSelect
              ref={field.ref}
              name={field.name}
              clearable={clearable}
              error={error}
              value={Array.isArray(field.value) ? field.value.map(String) : []}
              onChange={(value) => {
                field.onChange(value.map(Number));
              }}
              placeholder={placeholder}
              disabled={field.disabled || disabled}
              label={label}
              labelProps={LABEL_PROPS}
              {...asyncMultiSelectProps}
              onBlur={mergeBlur(field.onBlur, asyncMultiSelectProps?.onBlur)}
            />
          );
        }

        if (props.type === 'switch') {
          const { switchProps, label, disabled = false, name } = props;
          return (
            <Switch
              ref={field.ref}
              label={label}
              name={name}
              error={error}
              disabled={field.disabled || disabled}
              checked={field.value ?? false}
              onChange={(value) => {
                field.onChange(value.target.checked);
              }}
              {...switchProps}
              onBlur={mergeBlur(field.onBlur, switchProps?.onBlur)}
            />
          );
        }

        if (props.type === 'number-input') {
          const { disabled, label, numberInputProps } = props;

          return (
            <NumberInput
              ref={field.ref}
              name={field.name}
              label={label}
              disabled={field.disabled || disabled}
              error={error}
              value={field.value ?? ''}
              labelProps={LABEL_PROPS}
              onValueChange={({ floatValue }) => {
                field.onChange(floatValue);
              }}
              onBlur={mergeBlur(field.onBlur, numberInputProps?.onBlur)}
              {...numberInputProps}
            />
          );
        }

        if (props.type === 'textarea') {
          const { disabled, label, textareaProps } = props;

          return (
            <Textarea
              name={field.name}
              ref={field.ref}
              label={label}
              error={error}
              disabled={field.disabled || disabled}
              value={field.value ?? ''}
              labelProps={LABEL_PROPS}
              onChange={(event) => {
                field.onChange(event.currentTarget.value);
              }}
              onBlur={(e) => {
                field.onBlur();
                textareaProps?.onBlur?.(e);
              }}
              {...textareaProps}
            />
          );
        }

        if (props.type === 'multi-select') {
          const {
            data,
            clearable = true,
            multiSelectProps,
            placeholder,
            disabled = false,
            label,
            valueExtractor,
            onChangeFormatter,
          } = props;
          const displayValue = valueExtractor
            ? valueExtractor(field.value)
            : ((field.value as string[]) ?? []);

          return (
            <MultiSelect
              ref={field.ref}
              name={field.name}
              data={data}
              clearable={clearable}
              error={error}
              value={displayValue}
              onChange={(value) => {
                const finalValue = onChangeFormatter
                  ? onChangeFormatter(value, field.value)
                  : value;
                field.onChange(finalValue);
              }}
              placeholder={placeholder}
              disabled={field.disabled || disabled}
              label={label}
              labelProps={LABEL_PROPS}
              {...multiSelectProps}
              styles={{
                root: {
                  width: '100%',
                  maxWidth: '100%',
                  tableLayout: 'fixed',
                },
                input: {
                  minWidth: 0,
                  overflow: 'hidden',
                },
                pillsList: {
                  flexWrap: 'wrap',
                  width: '100%',
                  maxWidth: '100%',
                },
              }}
              onBlur={mergeBlur(field.onBlur, multiSelectProps?.onBlur)}
            />
          );
        }

        throw new Error(`Invalid field type`);
      }}
    />
  );
}

export default FormField;
