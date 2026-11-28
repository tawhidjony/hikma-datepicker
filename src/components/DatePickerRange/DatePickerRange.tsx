import React, { forwardRef, useEffect, useRef, useState } from "react";
import { cn } from "../../utils";
import { CalendarGrid } from "../DatePicker/CalendarGrid";
import { CalendarHeader } from "../DatePicker/CalendarHeader";
import { formatDate, getCalendarDays, isSameDay, parseDate } from "../DatePicker/dateUtils";
import type { DatePickerRangeProps, DateRangeValue } from "./types";

const isDateInRange = (date: Date, start: Date | null, end: Date | null): boolean => {
  if (!start) return false;
  if (isSameDay(date, start)) return true;
  if (!end) return false;
  if (isSameDay(date, end)) return true;
  return date > start && date < end;
};

const DatePickerRange = forwardRef<HTMLInputElement, DatePickerRangeProps>((props, ref) => {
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

  const [startDate, setStartDate] = useState<Date | null>(() => parseDate(value?.start ?? undefined));
  const [endDate, setEndDate] = useState<Date | null>(() => parseDate(value?.end ?? undefined));
  const [selectionMode, setSelectionMode] = useState<"start" | "end">("start");
  const [year, setYear] = useState<number>(() => (startDate ?? new Date()).getFullYear());
  const [month, setMonth] = useState<number>(() => (startDate ?? new Date()).getMonth());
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

  const emitChange = (val: DateRangeValue) => {
    onChange?.(val);
    register?.onChange(val);
  };

  const shiftMonth = (delta: number) => {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear());
    setMonth(next.getMonth());
  };

  const handleDateClick = (date: Date) => {
    let nextStart = startDate;
    let nextEnd = endDate;

    if (selectionMode === "start") {
      nextStart = date;
      if (nextEnd && date > nextEnd) nextEnd = null;
      setSelectionMode("end");
    } else if (nextStart && date < nextStart) {
      nextStart = date;
      nextEnd = null;
    } else {
      nextEnd = date;
      setOpen(false);
      setSelectionMode("start");
    }

    setStartDate(nextStart);
    setEndDate(nextEnd);
    emitChange({
      start: nextStart ? formatDate(nextStart, dateFormat) : null,
      end: nextEnd ? formatDate(nextEnd, dateFormat) : null,
    });
  };

  const clearDate = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setStartDate(null);
    setEndDate(null);
    setSelectionMode("start");
    emitChange({ start: null, end: null });
  };

  const displayValue =
    startDate && endDate
      ? `${formatDate(startDate, dateFormat)} - ${formatDate(endDate, dateFormat)}`
      : startDate
        ? `${formatDate(startDate, dateFormat)} - Select end date`
        : "";

  const calendarDays = getCalendarDays(
    year,
    month,
    (date) => isDateInRange(date, startDate, endDate),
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
          value={displayValue}
          onClick={() => setOpen(true)}
          placeholder={placeholder}
          readOnly
          className={cn(
            "dp:bg-gray-50 dp:border dp:border-gray-300 dp:text-gray-900 dp:text-sm dp:rounded dp:focus:ring-0 dp:focus:ring-primary-500 dp:focus:border-primary-500 dp:block dp:w-full dp:p-2.5 dp:dark:bg-gray-700 dp:dark:border-gray-600 dp:dark:placeholder-gray-400 dp:dark:text-white dp:dark:focus:ring-primary-500 dp:dark:focus:border-primary-500",
            errors && "dp:border-red-600 dp:focus:border-red-500",
            className
          )}
        />
        {startDate && (
          <button
            type="button"
            aria-label="Clear date range"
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

DatePickerRange.displayName = "DatePickerRange";

export default DatePickerRange;
