import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DatePickerRange } from "./index";

afterEach(cleanup);

describe("DatePickerRange", () => {
  it("selects a start and end date range and emits accurate onChange payloads", () => {
    const onChange = vi.fn();
    render(
      <DatePickerRange
        placeholder="Pick range"
        dateFormat="dd-MM-yyyy"
        value={{ start: "2026-06-01", end: null }}
        onChange={onChange}
      />
    );

    const input = screen.getByPlaceholderText("Pick range") as HTMLInputElement;
    fireEvent.click(input);

    // Select start date: 10
    fireEvent.click(screen.getAllByRole("button", { name: "10" })[0]);
    expect(onChange).toHaveBeenLastCalledWith({ start: "10-06-2026", end: null });
    expect(input.value).toBe("10-06-2026 - Select end date");

    // Select end date: 20
    fireEvent.click(screen.getAllByRole("button", { name: "20" })[0]);
    expect(onChange).toHaveBeenLastCalledWith({ start: "10-06-2026", end: "20-06-2026" });
    expect(input.value).toBe("10-06-2026 - 20-06-2026");
    expect(screen.queryByText("Sun")).toBeNull();
  });

  it("resets start date when selecting an earlier date in end mode", () => {
    const onChange = vi.fn();
    render(
      <DatePickerRange
        placeholder="Pick range"
        dateFormat="dd-MM-yyyy"
        value={{ start: "2026-06-01", end: null }}
        onChange={onChange}
      />
    );

    fireEvent.click(screen.getByPlaceholderText("Pick range"));

    // Select start: 20
    fireEvent.click(screen.getAllByRole("button", { name: "20" })[0]);
    // Select earlier date: 10 -> becomes new start, end is null
    fireEvent.click(screen.getAllByRole("button", { name: "10" })[0]);

    expect(onChange).toHaveBeenLastCalledWith({ start: "10-06-2026", end: null });
  });

  it("clears the selected range", () => {
    const onChange = vi.fn();
    render(
      <DatePickerRange
        placeholder="Pick range"
        value={{ start: "2026-06-10", end: "2026-06-20" }}
        onChange={onChange}
      />
    );

    const input = screen.getByPlaceholderText("Pick range") as HTMLInputElement;
    expect(input.value).not.toBe("");

    fireEvent.click(screen.getByLabelText("Clear date range"));
    expect(input.value).toBe("");
    expect(onChange).toHaveBeenCalledWith({ start: null, end: null });
  });
});
