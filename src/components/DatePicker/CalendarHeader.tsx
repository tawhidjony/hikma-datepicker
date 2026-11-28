import React from "react";
import { MONTHS } from "./dateUtils";

interface CalendarHeaderProps {
  month: number;
  year: number;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  month,
  year,
  onMonthChange,
  onYearChange,
  onPrevMonth,
  onNextMonth,
}) => (
  <div className="dp:flex dp:items-center dp:justify-between dp:gap-2 dp:p-2 dp:border-b dp:border-gray-300">
    <div className="dp:flex dp:items-center dp:gap-2">
      <select
        value={month}
        onChange={(e) => onMonthChange(Number(e.target.value))}
        className="dp:h-8 dp:px-2 dp:py-1 dp:bg-white dp:border dp:rounded dp:focus:outline-none"
      >
        {MONTHS.map((label, i) => (
          <option key={label} value={i}>{label}</option>
        ))}
      </select>
      <input
        type="number"
        value={year}
        onChange={(e) => {
          const val = parseInt(e.target.value, 10);
          if (!isNaN(val)) onYearChange(val);
        }}
        className="dp:h-8 dp:px-2 dp:py-1 dp:bg-white dp:border dp:rounded dp:max-w-20 dp:focus:outline-none"
      />
    </div>
    <div className="dp:flex dp:items-center dp:justify-center dp:gap-2">
      <button
        type="button"
        aria-label="Previous month"
        className="dp:flex dp:items-center dp:justify-center dp:w-8 dp:h-8 dp:text-white dp:border-none dp:rounded dp:cursor-pointer dp:bg-primary-500"
        onClick={onPrevMonth}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="dp:size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next month"
        className="dp:flex dp:items-center dp:justify-center dp:w-8 dp:h-8 dp:text-white dp:border-none dp:rounded dp:cursor-pointer dp:bg-primary-500"
        onClick={onNextMonth}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="dp:size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  </div>
);
