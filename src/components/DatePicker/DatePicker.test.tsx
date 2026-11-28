import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DatePicker } from "./index";

afterEach(cleanup);

describe("DatePicker", () => {
  it("renders input with placeholder and opens calendar on click", () => {
    render(<DatePicker placeholder="Pick a date" />);
    const input = screen.getByPlaceholderText("Pick a date");
    expect(screen.queryByText("Sun")).toBeNull();

    fireEvent.click(input);
    expect(screen.getByText("Sun")).toBeTruthy();
  });

  it("selects a date, calls onChange, and closes the calendar", () => {
    const onChange = vi.fn();
    render(
      <DatePicker
        placeholder="Pick a date"
        dateFormat="dd-MM-yyyy"
        value="2026-06-01"
        onChange={onChange}
      />
    );

    const input = screen.getByPlaceholderText("Pick a date") as HTMLInputElement;
    fireEvent.click(input);

    const day15 = screen.getAllByRole("button", { name: "15" })[0];
    fireEvent.click(day15);

    expect(onChange).toHaveBeenCalledWith("15-06-2026");
    expect(input.value).toBe("15-06-2026");
    expect(screen.queryByText("Sun")).toBeNull();
  });

  it("clears the selected date when clicking the clear button", () => {
    const onChange = vi.fn();
    render(
      <DatePicker
        placeholder="Pick a date"
        value="2026-06-15"
        onChange={onChange}
      />
    );

    const input = screen.getByPlaceholderText("Pick a date") as HTMLInputElement;
    expect(input.value).not.toBe("");

    fireEvent.click(screen.getByLabelText("Clear date"));
    expect(input.value).toBe("");
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it("navigates to next and previous months", () => {
    render(<DatePicker placeholder="Pick a date" value="2026-06-15" />);
    fireEvent.click(screen.getByPlaceholderText("Pick a date"));

    const select = screen.getByRole("combobox") as HTMLSelectElement;
    expect(select.value).toBe("5"); // June

    fireEvent.click(screen.getByLabelText("Next month"));
    expect(select.value).toBe("6"); // July

    fireEvent.click(screen.getByLabelText("Previous month"));
    expect(select.value).toBe("5"); // June
  });
});
