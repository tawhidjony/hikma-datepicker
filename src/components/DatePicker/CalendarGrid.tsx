import React from "react";
import { cn } from "../../utils";
import { WEEKDAYS } from "./dateUtils";
import type { CalendarDay } from "./types";

interface CalendarGridProps {
  days: CalendarDay[];
  todayDateStyle?: string;
  selectedStyle?: string;
  onSelect: (date: Date) => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  days,
  todayDateStyle,
  selectedStyle,
  onSelect,
}) => (
  <>
    <div className="dp:grid dp:grid-cols-7 dp:p-2 dp:bg-gray-100">
      {WEEKDAYS.map((day) => (
        <span key={day} className="dp:font-bold dp:text-center">{day}</span>
      ))}
    </div>
    <div className="dp:grid dp:grid-cols-7 dp:p-2 dp:gap-y-1 dp:gap-x-1">
      {days.map(({ date, isCurrentMonth, isToday, isSelected, disabled }) => (
        <button
          type="button"
          key={date.toISOString()}
          disabled={disabled}
          onClick={() => !disabled && onSelect(date)}
          className={cn(
            "dp:p-1 dp:border dp:border-gray-300 dp:rounded",
            disabled ? "dp:opacity-50 dp:cursor-not-allowed" : "dp:cursor-pointer",
            !isCurrentMonth
              ? "dp:text-gray-400 dp:bg-white dp:hover:bg-gray-100"
              : isToday
                ? cn("dp:border-primary-600 dp:bg-primary-200", todayDateStyle)
                : isSelected
                  ? cn("dp:bg-primary-400 dp:text-primary-900 dp:border-primary-600", selectedStyle)
                  : "dp:bg-white dp:hover:bg-gray-100"
          )}
        >
          {date.getDate()}
        </button>
      ))}
    </div>
  </>
);
