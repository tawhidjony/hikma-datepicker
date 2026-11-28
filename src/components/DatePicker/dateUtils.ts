import type { CalendarDay } from "./types";

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export const isSameDay = (a: Date, b: Date): boolean =>
  a.getDate() === b.getDate() &&
  a.getMonth() === b.getMonth() &&
  a.getFullYear() === b.getFullYear();

export const formatDate = (date: Date, format: string): string => {
  const tokens: Record<string, string> = {
    MMMM: date.toLocaleString("default", { month: "long" }),
    MMM: date.toLocaleString("default", { month: "short" }),
    MM: String(date.getMonth() + 1).padStart(2, "0"),
    dd: String(date.getDate()).padStart(2, "0"),
    yyyy: String(date.getFullYear()),
    yy: String(date.getFullYear()).slice(-2),
  };
  return format.replace(/MMMM|MMM|MM|dd|yyyy|yy/g, (match) => tokens[match]);
};

export const parseDate = (value?: string): Date | null => {
  if (!value) return null;
  const date = new Date(value);
  return isNaN(date.getTime()) ? null : date;
};

export const getCalendarDays = (
  year: number,
  month: number,
  isSelected: (date: Date) => boolean,
  disablePastDates: boolean
): CalendarDay[] => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const firstDayOfMonth = new Date(year, month, 1).getDay();

  return Array.from({ length: 42 }, (_, idx) => {
    const date = new Date(year, month, idx - firstDayOfMonth + 1);
    return {
      date,
      isCurrentMonth: date.getMonth() === month,
      isToday: isSameDay(date, today),
      isSelected: isSelected(date),
      disabled: disablePastDates && date < today,
    };
  });
};
