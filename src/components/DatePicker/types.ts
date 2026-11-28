export interface DatePickerProps {
  className?: string;
  selectedStyle?: string;
  todayDateStyle?: string;
  onChange?: (value: string | null) => void;
  value?: string;
  register?: { onChange: (value: string | null) => void };
  fullWidth?: boolean;
  errors?: boolean;
  dateFormat?: string;
  placeholder?: string;
  title?: string;
  name?: string;
  disablePastDates?: boolean;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  disabled: boolean;
}
