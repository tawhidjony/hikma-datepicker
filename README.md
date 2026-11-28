# @devfyit/datepicker

![NPM Version](https://img.shields.io/npm/v/@devfyit/datepicker)
![License](https://img.shields.io/npm/l/@devfyit/datepicker)

Lightweight, accessible React date and date-range picker components with isolated styles and full TypeScript support.

| DatePicker | DatePickerRange |
| :-: | :-: |
| ![DatePicker](./src/assets/datepicker.png) | ![DatePickerRange](./src/assets/datepicker_range.png) |

## Features

- **Single & Range Selection** — `DatePicker` and `DatePickerRange` out of the box.
- **Zero Style Conflicts** — Precompiled Tailwind CSS v4 utilities scoped with the `dp:` prefix.
- **Customizable** — Flexible date format tokens, custom class overrides, and CSS variable theming.
- **TypeScript Ready** — Shipped with full `.d.ts` type definitions and `forwardRef` support.

## Installation

```bash
npm install @devfyit/datepicker
# or
yarn add @devfyit/datepicker
# or
pnpm add @devfyit/datepicker
# or
bun add @devfyit/datepicker
```

## Usage

Import the stylesheet once in your app entry (or component) and render `DatePicker` or `DatePickerRange`.

### Single Date (`DatePicker`)

```tsx
import { DatePicker } from "@devfyit/datepicker";
import "@devfyit/datepicker/dist/index.css";

export default function Example() {
  return (
    <DatePicker
      title="Booking Date"
      name="bookingDate"
      placeholder="Select a date"
      dateFormat="dd-MM-yyyy"
      disablePastDates
      onChange={(date) => console.log("Selected:", date)}
    />
  );
}
```

### Date Range (`DatePickerRange`)

```tsx
import { DatePickerRange } from "@devfyit/datepicker";
import "@devfyit/datepicker/dist/index.css";

export default function RangeExample() {
  return (
    <DatePickerRange
      title="Stay Period"
      name="stayPeriod"
      placeholder="Select date range"
      dateFormat="MMM dd, yyyy"
      disablePastDates
      onChange={(range) => console.log("Range:", range.start, range.end)}
    />
  );
}
```

## Props

### Shared Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `dateFormat` | `string` | `"MM/dd/yyyy"` | Output format (`dd`, `MM`, `MMM`, `MMMM`, `yy`, `yyyy`). |
| `placeholder` | `string` | `"Select date"` | Input placeholder text. |
| `title` | `string` | `""` | Optional `<label>` text rendered above the input. |
| `name` | `string` | `""` | Input `name` and `id` attribute. |
| `disablePastDates` | `boolean` | `false` | Disables dates earlier than today. |
| `fullWidth` | `boolean` | `false` | Stretches container to `100%` width. |
| `errors` | `boolean` | `false` | Applies error border styling to the input. |
| `className` | `string` | — | Custom classes merged onto the `<input>` element. |
| `todayDateStyle` | `string` | — | Custom classes for today's calendar cell. |
| `selectedStyle` | `string` | — | Custom classes for selected calendar cell(s). |

### Component-Specific Props

| Component | `value` | `onChange` / `register.onChange` |
| :--- | :--- | :--- |
| `DatePicker` | `string` | `(value: string \| null) => void` |
| `DatePickerRange` | `{ start: string \| null; end: string \| null }` | `(value: DateRangeValue) => void` |

### Supported `dateFormat` Tokens

| Token | Output Example | Description |
| :--- | :--- | :--- |
| `dd` | `05` | Two-digit day of the month |
| `MM` | `01` | Two-digit month (`01`–`12`) |
| `MMM` | `Jan` | Short month name |
| `MMMM` | `January` | Full month name |
| `yy` | `26` | Two-digit year |
| `yyyy` | `2026` | Four-digit year |

## Theme Customization

Override the `--dp-color-primary-*` CSS variables in your global stylesheet to match your brand palette:

```css
:root {
  --dp-color-primary-200: #d7cfff;
  --dp-color-primary-400: #9b77ff;
  --dp-color-primary-500: #7d40ff;
  --dp-color-primary-600: #6f19ff;
  --dp-color-primary-900: #4507ac;
}
```

## License

ISC
