import { describe, expect, it } from "vitest";
import { formatDate, getCalendarDays, isSameDay, parseDate } from "./dateUtils";

describe("dateUtils", () => {
  it("formats dates with all supported tokens without corrupting MMMM/MMM", () => {
    const date = new Date(2026, 0, 5); // Jan 5, 2026
    expect(formatDate(date, "dd-MM-yyyy")).toBe("05-01-2026");
    expect(formatDate(date, "MM/dd/yy")).toBe("01/05/26");
    expect(formatDate(date, "MMMM dd, yyyy")).toBe("January 05, 2026");
    expect(formatDate(date, "MMM dd, yyyy")).toBe("Jan 05, 2026");
  });

  it("parses valid date strings and returns null for invalid/empty input", () => {
    expect(parseDate(undefined)).toBeNull();
    expect(parseDate("")).toBeNull();
    expect(parseDate("not-a-date")).toBeNull();
    const parsed = parseDate("2026-05-15");
    expect(parsed).toBeInstanceOf(Date);
    expect(parsed?.getFullYear()).toBe(2026);
  });

  it("compares same day regardless of time", () => {
    const a = new Date(2026, 5, 10, 9, 0);
    const b = new Date(2026, 5, 10, 22, 30);
    const c = new Date(2026, 5, 11, 9, 0);
    expect(isSameDay(a, b)).toBe(true);
    expect(isSameDay(a, c)).toBe(false);
  });

  it("generates a 42-day calendar grid", () => {
    const days = getCalendarDays(2026, 0, () => false, false);
    expect(days).toHaveLength(42);
    expect(days.filter((d) => d.isCurrentMonth)).toHaveLength(31);
  });
});
