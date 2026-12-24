import s from './date-picker.module.scss';
import { DatePicker as ChakraDatePicker, type DatePickerValueChangeDetails } from '@chakra-ui/react';
import { parseDate } from '@internationalized/date';
import { CalendarDays, ChevronLeft, ChevronRight, X } from 'lucide-react';

import { useLocale } from '@shared/i18n';

interface DatePickerProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  placeholder?: string;
}

export const DatePicker = ({ id, value, onChange, min, placeholder }: DatePickerProps) => {
  const { locale } = useLocale();
  const selected = value === '' ? null : parseDate(value);
  const minDate = min === undefined ? undefined : parseDate(min);

  const handleValueChange = (details: DatePickerValueChangeDetails): void => {
    const [next] = details.value;
    onChange(next === undefined ? '' : next.toString());
  };

  return (
    <ChakraDatePicker.Root
      closeOnSelect
      locale={locale}
      min={minDate}
      onValueChange={handleValueChange}
      positioning={{ placement: 'bottom-start' }}
      selectionMode="single"
      value={selected === null ? [] : [selected]}
    >
      <ChakraDatePicker.Control className={s.control}>
        <ChakraDatePicker.Input className={s.input} id={id} placeholder={placeholder} />
        <ChakraDatePicker.IndicatorGroup className={s.indicators}>
          <ChakraDatePicker.ClearTrigger className={s.iconButton}>
            <X size={16} />
          </ChakraDatePicker.ClearTrigger>
          <ChakraDatePicker.Trigger className={s.iconButton}>
            <CalendarDays size={16} />
          </ChakraDatePicker.Trigger>
        </ChakraDatePicker.IndicatorGroup>
      </ChakraDatePicker.Control>
      <ChakraDatePicker.Positioner>
        <ChakraDatePicker.Content className={s.content}>
          <ChakraDatePicker.Header className={s.header}>
            <ChakraDatePicker.PrevTrigger className={s.iconButton}>
              <ChevronLeft size={16} />
            </ChakraDatePicker.PrevTrigger>
            <ChakraDatePicker.ViewTrigger className={s.viewTrigger}>
              <ChakraDatePicker.RangeText />
            </ChakraDatePicker.ViewTrigger>
            <ChakraDatePicker.NextTrigger className={s.iconButton}>
              <ChevronRight size={16} />
            </ChakraDatePicker.NextTrigger>
          </ChakraDatePicker.Header>
          <ChakraDatePicker.View view="day">
            <ChakraDatePicker.DayTable />
          </ChakraDatePicker.View>
          <ChakraDatePicker.View view="month">
            <ChakraDatePicker.MonthTable />
          </ChakraDatePicker.View>
          <ChakraDatePicker.View view="year">
            <ChakraDatePicker.YearTable />
          </ChakraDatePicker.View>
        </ChakraDatePicker.Content>
      </ChakraDatePicker.Positioner>
    </ChakraDatePicker.Root>
  );
};
