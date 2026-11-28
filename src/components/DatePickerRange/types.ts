export interface DateRangeValue {
  start: string | null;
  end: string | null;
}

export interface DatePickerRangeProps {
  className?: string;
  selectedStyle?: string;
  todayDateStyle?: string;
  onChange?: (value: DateRangeValue) => void;
  value?: DateRangeValue;
  register?: { onChange: (value: DateRangeValue) => void };
  fullWidth?: boolean;
  errors?: boolean;
  dateFormat?: string;
  placeholder?: string;
  title?: string;
  name?: string;
  disablePastDates?: boolean;
}
