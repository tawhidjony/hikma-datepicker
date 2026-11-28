import React, { forwardRef, useEffect, useRef, useState } from "react";
import { cn } from "../../utils";
import { CalendarGrid } from "./CalendarGrid";
import { CalendarHeader } from "./CalendarHeader";
import { formatDate, getCalendarDays, isSameDay, parseDate } from "./dateUtils";
import type { DatePickerProps } from "./types";

const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>((props, ref) => {
  const {
    className,
    selectedStyle,
    todayDateStyle,
    onChange,
    value,
    register,
    fullWidth = false,
    errors = false,
    dateFormat = "MM/dd/yyyy",
    placeholder = "Select date",
    title = "",
    name = "",
    disablePastDates = false,
  } = props;

  const [selectedDate, setSelectedDate] = useState<Date | null>(() => parseDate(value));
  const [year, setYear] = useState<number>(() => (selectedDate ?? new Date()).getFullYear());
  const [month, setMonth] = useState<number>(() => (selectedDate ?? new Date()).getMonth());
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const emitChange = (val: string | null) => {
    onChange?.(val);
    register?.onChange(val);
  };

  const shiftMonth = (delta: number) => {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear());
    setMonth(next.getMonth());
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setYear(date.getFullYear());
    setMonth(date.getMonth());
    setOpen(false);
    emitChange(formatDate(date, dateFormat));
  };

  const clearDate = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSelectedDate(null);
    emitChange(null);
  };

  const calendarDays = getCalendarDays(
    year,
    month,
    (date) => (selectedDate ? isSameDay(date, selectedDate) : false),
    disablePastDates
  );

  return (
    <div className={cn("dp:relative", fullWidth && "dp:w-full")} ref={containerRef}>
      {title && <label htmlFor={name}>{title}</label>}
      <div className="dp:relative">
        <input
          id={name || undefined}
          name={name || undefined}
          type="text"
          ref={ref}
          value={selectedDate ? formatDate(selectedDate, dateFormat) : ""}
          onClick={() => setOpen(true)}
          placeholder={placeholder}
          readOnly
          className={cn(
            "dp:bg-gray-50 dp:border dp:border-gray-300 dp:text-gray-900 dp:text-sm dp:rounded dp:focus:ring-0 dp:focus:ring-primary-500 dp:focus:border-primary-500 dp:block dp:w-full dp:p-2.5 dp:dark:bg-gray-700 dp:dark:border-gray-600 dp:dark:placeholder-gray-400 dp:dark:text-white dp:dark:focus:ring-primary-500 dp:dark:focus:border-primary-500",
            errors && "dp:border-red-600 dp:focus:border-red-500",
            className
          )}
        />
        {selectedDate && (
          <button
            type="button"
            aria-label="Clear date"
            className="dp:absolute dp:text-gray-400 dp:transform dp:-translate-y-1/2 dp:right-2 dp:top-1/2 dp:hover:text-gray-600"
            onClick={clearDate}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="dp:w-5 dp:h-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>

      {open && (
        <div className="dp:absolute dp:top-[110%] dp:left-0 dp:bg-white dp:border dp:border-gray-300 dp:rounded dp:z-[9999]">
          <CalendarHeader
            month={month}
            year={year}
            onMonthChange={setMonth}
            onYearChange={setYear}
            onPrevMonth={() => shiftMonth(-1)}
            onNextMonth={() => shiftMonth(1)}
          />
          <CalendarGrid
            days={calendarDays}
            todayDateStyle={todayDateStyle}
            selectedStyle={selectedStyle}
            onSelect={handleDateClick}
          />
        </div>
      )}
    </div>
  );
});

DatePicker.displayName = "DatePicker";

export default DatePicker;
