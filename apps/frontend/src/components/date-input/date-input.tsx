import {
  ActionIcon,
  Box,
  CloseButton,
  Group,
  InputBase,
  Popover,
  type InputBaseProps,
} from '@mantine/core';
import { DatePicker } from '@mantine/dates';
import { IconCalendar } from '@tabler/icons-react';
import dayjs from 'dayjs';
import { useState } from 'react';
import { PatternFormat, type PatternFormatProps } from 'react-number-format';

export type DateInputProps = Omit<
  InputBaseProps,
  'component' | 'onChange' | 'value'
> &
  Omit<PatternFormatProps, 'customInput' | 'format' | 'onChange' | 'value'> & {
    format?: string;
    value?: string;
    minDate?: Date;
    maxDate?: Date;
    onChange: (value: string | null) => void;
  };

export default function DateInput({
  format = '##/##/####',
  placeholder = 'DD/MM/YYYY',
  onChange,
  value,
  onFocus,
  minDate,
  maxDate,
  ...other
}: DateInputProps) {
  const [opened, setOpened] = useState(false);

  const parsedDateObj = value && value !== '' ? dayjs(value) : null;
  const calendarDate = parsedDateObj?.isValid() ? parsedDateObj.toDate() : null;
  const [date, setDate] = useState<Date>(calendarDate || new Date());

  return (
    <Popover
      opened={opened}
      onChange={setOpened}
      position="bottom-start"
      withArrow
      shadow="md"
    >
      <Popover.Target>
        <Box w="100%">
          <InputBase
            autoComplete="off"
            component={PatternFormat}
            format={format}
            placeholder={placeholder}
            value={parsedDateObj?.format('DD/MM/YYYY') ?? ''}
            onFocus={(e) => {
              onFocus?.(e);
              setOpened(true);
            }}
            rightSection={
              <Group gap={0} mr={4}>
                {value && value != '' && (
                  <CloseButton
                    size="sm"
                    variant="transparent"
                    onClick={(e) => {
                      e.stopPropagation();
                      onChange(null);
                    }}
                  />
                )}
                <ActionIcon
                  variant="subtle"
                  c="dimmed"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpened((o) => !o);
                  }}
                >
                  <IconCalendar size={18} />
                </ActionIcon>
              </Group>
            }
            rightSectionWidth={value ? 70 : 40}
            rightSectionPointerEvents="all"
            onValueChange={(values, sourceInfo) => {
              if (sourceInfo.source === 'prop') return;

              if (values.value.length === 8) {
                const parsedDate = dayjs(
                  values.formattedValue,
                  'DD/MM/YYYY',
                  'it',
                );
                const isBeforeMin =
                  minDate && parsedDate.isBefore(dayjs(minDate), 'day');
                const isAfterMax =
                  maxDate && parsedDate.isAfter(dayjs(maxDate), 'day');
                if (parsedDate.isValid() && !isBeforeMin && !isAfterMax) {
                  setDate(parsedDate.toDate());
                  onChange(parsedDate.format('YYYY-MM-DD'));
                } else {
                  onChange(null);
                }
              } else {
                onChange(null);
              }
            }}
            {...other}
          />
        </Box>
      </Popover.Target>

      <Popover.Dropdown>
        <DatePicker
          value={calendarDate}
          date={date}
          minDate={minDate}
          maxDate={maxDate}
          onDateChange={(d) => setDate(dayjs(d).toDate())}
          onChange={(d) => {
            setOpened(false);
            if (d) {
              setDate(dayjs(d).toDate());
              onChange(dayjs(d).format('YYYY-MM-DD'));
            } else {
              onChange(null);
            }
          }}
        />
      </Popover.Dropdown>
    </Popover>
  );
}
