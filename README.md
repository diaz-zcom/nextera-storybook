# NextEra Design System

Code version of the **NextEra - DS - Delivery** Figma file: tokens, typography, components and icons, plus rule files that make AI code editors (Claude Code, Cursor, GitHub Copilot, Windsurf, and any tool that reads `AGENTS.md`) generate UI that follows the system.


## What is inside

| Path | Contents |
|---|---|
| `tokens/tokens.json` | **Source of truth.** 189 tokens in W3C Design Tokens format |
| `tokens/tokens.resolved.json` | Flat `--nx-*` → value map |
| `css/nextera.css` | Entry point: imports tokens, typography, base and components |
| `css/tokens.css` | All tokens as CSS custom properties (`--nx-*`) |
| `css/typography.css` | `.nx-*` classes for every Figma text style |
| `css/components.css` | Button, field, select, textarea, search, chip, toast, tabs, pagination, table |
| `dist/nextera.css` | Everything above in one file |
| `tailwind/` | Tailwind v3 preset and Tailwind v4 `@theme` file |
| `icons/` | 41 SVG icons (`currentColor`), a sprite and a manifest |
| `examples/index.html` | Live reference of every component and state |
| `docs/` | Component specs and Figma audit notes |
| `AGENTS.md` | Rules for AI assistants (the canonical copy) |
| `CLAUDE.md`, `.cursor/rules/`, `.github/copilot-instructions.md`, `.windsurfrules` | Per-tool copies of `AGENTS.md` |

## Use it in a project

### 1. Add the design system

```bash
# inside your project
git clone https://github.com/<your-org>/nextera-design-system.git
# or, to keep it updatable:
git submodule add https://github.com/<your-org>/nextera-design-system.git
```

### 2. Load the styles

```html
<link rel="stylesheet" href="nextera-design-system/css/nextera.css">
```

Or in CSS: `@import "nextera-design-system/css/nextera.css";`

Tailwind v4: `@import "tailwindcss"; @import "nextera-design-system/tailwind/theme.css";`
Tailwind v3: `presets: [require("./nextera-design-system/tailwind/tailwind.preset.cjs")]`

### 3. Teach your AI editor the system

```bash
sh nextera-design-system/scripts/install-ai-rules.sh
```

This copies the rule files into your project root (it appends to an existing `AGENTS.md`, `CLAUDE.md` or `.windsurfrules` instead of overwriting). After that, prompts like "build an appointments page" come out using NextEra tokens, components and icons.

| Editor | File it reads |
|---|---|
| Claude Code | `CLAUDE.md` (imports `AGENTS.md`) |
| Cursor | `.cursor/rules/nextera-design-system.mdc` |
| GitHub Copilot | `.github/copilot-instructions.md` |
| Windsurf | `.windsurfrules` |
| Codex, Zed, Jules, others | `AGENTS.md` |

## React components and Storybook

Every component is also available as a typed React component (React 18 or 19), documented in Storybook.

```bash
npm install git+ssh://git@github.com/diaz-zcom/nextera-storybook.git
```

The package keeps the name `nextera-design-system`, so imports use that name:

```tsx
import "nextera-design-system/styles.css"; // once, at your app root
import { Button, TextField, Toast, Table, Pagination } from "nextera-design-system/react";

<TextField label="Patient name" placeholder="Full name" helperText="As shown on their ID" />
<Button icon="save">Save patient</Button>
```

Components: `Button`, `TextField`, `Select`, `Textarea`, `Search` (+ `SearchPanel`, `SearchSection`, `SearchList`, `SearchItem`), `Chip`, `ChipGroup`, `Toast`, `Tabs`, `Pagination`, `Table`, `Icon`, `Text`.

To browse them, with live controls, props tables and copyable code:

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static site in storybook-static/, deployable anywhere
```

| Path | Contents |
|---|---|
| `src/react/` | Component source (`*.tsx`) and stories (`*.stories.tsx`) |
| `src/stories/` | Introduction page and Foundations (colors, typography, icons) |
| `.storybook/` | Storybook config; loads `css/nextera.css` so CSS edits show up live |
| `dist/react/` | Built package, created by `npm run build:react` (runs automatically on install) |

After adding or changing an SVG in `icons/svg`, run `npm run icons` to update the React `Icon` component.

## Quick example

```html
<div class="nx-field">
  <label class="nx-field__label" for="name">Patient name</label>
  <div class="nx-field__body">
    <div class="nx-field__control"><input class="nx-field__input" id="name" placeholder="Full name"></div>
  </div>
</div>
<button class="nx-btn nx-btn--fill">Save patient</button>
```

## Components

Every component is plain HTML plus `nx-*` classes from `css/components.css`, so it works in any framework (React, Vue, Angular, Svelte, server templates). In React, write `className` instead of `class`. All states (hover, pressed, focus, disabled) are built in. Open `examples/index.html` to see each one live, and `docs/components.md` for exact measurements.

The snippets reference icons through the sprite. Include `icons/sprite.svg` once in the page (inline it in `<body>`), or paste the individual file from `icons/svg/` in place of each `<use>`.

### Button

Triggers an action. Use one **fill** button per view for the main action, **outline** for secondary actions, and **ghost** for low-emphasis or inline actions.

| Modifier | Options |
|---|---|
| Type | `nx-btn--fill`, `nx-btn--outline`, `nx-btn--ghost` |
| Size | `nx-btn--xl` (56px), `nx-btn--lg` (48px), `nx-btn--md` (40px, default), `nx-btn--sm` (32px) |
| Other | `nx-btn--block` (full width), `nx-btn--critical` (red ghost text, used inside error toasts) |

```html
<button class="nx-btn nx-btn--fill">
  <svg class="nx-icon" aria-hidden="true"><use href="#nx-icon-calendar-blank"/></svg>
  Book appointment
</button>
<button class="nx-btn nx-btn--outline">Reschedule</button>
<button class="nx-btn nx-btn--ghost nx-btn--sm">View details</button>
<button class="nx-btn nx-btn--fill" disabled>Submit</button>
```

A leading icon is optional; the button tightens its left padding automatically when one is present. Use the `disabled` attribute (or `aria-disabled="true"` on links) for the disabled state.

### Text field

Single-line input with a label, an optional trailing icon and helper text. Default width is 360px; add `nx-field--wide` to fill the container.

```html
<div class="nx-field">
  <label class="nx-field__label" for="phone">Emergency contact</label>
  <div class="nx-field__body">
    <div class="nx-field__control">
      <input class="nx-field__input" id="phone" type="tel" placeholder="Phone number" aria-describedby="phone-help">
    </div>
    <p class="nx-field__helper" id="phone-help">
      <svg class="nx-icon nx-icon--sm" aria-hidden="true"><use href="#nx-icon-info"/></svg>
      Include the country code
    </p>
  </div>
</div>
```

| State | How to apply |
|---|---|
| Hover, focused | Automatic (border turns grey on hover, blue on focus; helper turns blue while focused) |
| Error | Add `nx-field--error` to `.nx-field`, `aria-invalid="true"` to the input, and use the `alert` icon in the helper |
| Disabled | Add `disabled` to the input (or `nx-field--disabled` to `.nx-field`) |

### Select

Same structure as the text field, with an `arrow-down` icon at the end of the control. Use a native `<select>` for simple lists, or a button that opens your own menu.

```html
<div class="nx-field">
  <label class="nx-field__label" for="dept">Department</label>
  <div class="nx-field__body">
    <div class="nx-field__control">
      <select class="nx-field__input" id="dept">
        <option>Cardiology</option>
        <option>Dermatology</option>
      </select>
      <svg class="nx-icon" aria-hidden="true"><use href="#nx-icon-arrow-down"/></svg>
    </div>
  </div>
</div>
```

### Textarea

Multi-line input for notes and free text (Figma: Large Text Field). Add `nx-field__control--multiline` to the control. Use the footer for a character counter.

```html
<div class="nx-field nx-field--wide">
  <label class="nx-field__label" for="reason">Reason for consultation</label>
  <div class="nx-field__body">
    <div class="nx-field__control nx-field__control--multiline">
      <textarea class="nx-field__input" id="reason" maxlength="500" placeholder="Describe symptoms"></textarea>
    </div>
    <div class="nx-field__footer"><span class="nx-field__count">0/500</span></div>
  </div>
</div>
```

It supports the same error and disabled states as the text field.

### Search

A floating search bar for finding patients, doctors or appointments. The default is the web version (up to 880px); add `nx-search--mobile` for the 398px mobile version, which uses smaller input text.

```html
<div class="nx-search">
  <div class="nx-search__bar">
    <svg class="nx-icon nx-icon--lg" aria-hidden="true"><use href="#nx-icon-search"/></svg>
    <input class="nx-search__input" type="search" placeholder="Search for patients, doctors and appointments" aria-label="Search">
    <div class="nx-search__actions">
      <button class="nx-search__action" aria-label="Filters">
        <svg class="nx-icon nx-icon--lg" aria-hidden="true"><use href="#nx-icon-filter"/></svg>
      </button>
    </div>
  </div>
</div>
```

The bar gets a dark border on hover and a blue border on focus automatically. While the user types, add a clear button (`close-circle` icon) inside `.nx-search__actions`. To show suggestions, add a panel after the bar:

```html
<div class="nx-search__panel">
  <div class="nx-search__section">
    <p class="nx-search__section-title">What can we help you find?</p>
    <div class="nx-chip-group">
      <button class="nx-chip">Doctors</button>
      <button class="nx-chip">Patients</button>
    </div>
  </div>
  <div class="nx-search__section">
    <div class="nx-search__section-head">
      <p class="nx-search__section-title">Recent search</p>
      <button class="nx-search__clear">Clear all</button>
    </div>
    <ul class="nx-search__list">
      <li class="nx-search__item"><svg class="nx-icon" aria-hidden="true"><use href="#nx-icon-clock"/></svg>Dr. Lorem Ipsum</li>
    </ul>
  </div>
</div>
```

### Chip

A small selectable label for quick filters and search suggestions. Group chips in `nx-chip-group`, which handles wrapping and spacing.

```html
<div class="nx-chip-group">
  <button class="nx-chip">Today</button>
  <button class="nx-chip">This week</button>
</div>
```

### Toast

A short message confirming an action or reporting a problem. Toasts are up to 480px wide.

| Variant | Use for | Leading icon | Role |
|---|---|---|---|
| `nx-toast--success` | Completed actions | `single-tick` | `role="status"` |
| `nx-toast--error` | Failures that need attention | `alert` | `role="alert"` |
| `nx-toast--info` | Tips and neutral information | `info` | `role="status"` |
| `nx-toast--neutral` | General notices on a white card | `info` | `role="status"` |

```html
<div class="nx-toast nx-toast--success" role="status">
  <svg class="nx-icon nx-toast__icon" aria-hidden="true"><use href="#nx-icon-single-tick"/></svg>
  <div class="nx-toast__content">
    <p class="nx-toast__title">Request accepted</p>
    <p class="nx-toast__message">Elena Rodriguez’s booking has been confirmed.</p>
  </div>
  <button class="nx-toast__close" aria-label="Dismiss">
    <svg class="nx-icon" aria-hidden="true"><use href="#nx-icon-close"/></svg>
  </button>
</div>
```

The message line is optional for one-line toasts. An error toast can offer a recovery action in place of the close button:

```html
<div class="nx-toast__action">
  <button class="nx-btn nx-btn--ghost nx-btn--sm nx-btn--critical">Send crash report</button>
</div>
```

### Tabs

Switches between views of the same content. Mark the active tab with `aria-selected="true"`; it gets the green-tinted selected style.

```html
<div class="nx-tabs" role="tablist">
  <button class="nx-tab" role="tab" aria-selected="true">Upcoming</button>
  <button class="nx-tab" role="tab" aria-selected="false">Past</button>
  <button class="nx-tab" role="tab" aria-selected="false">Cancelled</button>
</div>
```

Switching the selected tab and showing the matching panel is up to your app's JavaScript.

### Table

Displays records such as prescriptions or appointments: a tinted header row, 56px body rows and zebra striping. Wrap it in `nx-table-wrap` so wide tables scroll sideways on small screens. Add `nx-table__key` to identifier cells to make them bold.

```html
<div class="nx-table-wrap">
  <table class="nx-table">
    <thead>
      <tr><th>#Id</th><th>Date</th><th>Medication</th><th>Dosage</th></tr>
    </thead>
    <tbody>
      <tr><td class="nx-table__key">ORD-2025-001</td><td>2025-10-11</td><td>Amoxicillin 500 mg</td><td>1 Capsule</td></tr>
      <tr><td class="nx-table__key">ORD-2025-002</td><td>2025-10-11</td><td>Loratadine 10 mg</td><td>1 Tablet</td></tr>
    </tbody>
  </table>
</div>
```

### Pagination

Moves between pages of a table (Figma: Table Footer). Place it directly under the table. It shows a result summary on the left and page controls on the right.

```html
<nav class="nx-pagination" aria-label="Pagination">
  <p class="nx-pagination__summary"><span>Showing</span><strong>8/24 Appointments</strong></p>
  <div class="nx-pagination__controls">
    <button class="nx-pagination__step" disabled>Previous</button>
    <ol class="nx-pagination__pages">
      <li><button class="nx-page" aria-current="page">1</button></li>
      <li><button class="nx-page">2</button></li>
      <li><button class="nx-page">3</button></li>
    </ol>
    <button class="nx-pagination__step">Next</button>
  </div>
</nav>
```

Mark the current page with `aria-current="page"`. Disable "Previous" on the first page and "Next" on the last.

### Icon

41 line icons on a 20px grid. Icons take the text color of their parent, so color them by setting `color` on the surrounding element.

| Class | Size |
|---|---|
| `nx-icon--sm` | 16px (helper text, small buttons) |
| `nx-icon` | 20px (default) |
| `nx-icon--lg` | 24px (search bar) |

```html
<span style="color: var(--nx-critical-foreground)">
  <svg class="nx-icon" aria-hidden="true"><use href="#nx-icon-alert"/></svg>
</span>
```

The full list of icon names is in `icons/icons.json`. Icon-only buttons need an `aria-label`.

### Typography

Not a component, but used everywhere: apply a text-style class instead of setting font properties by hand.

```html
<h1 class="nx-heading-h1">Appointments</h1>
<h2 class="nx-heading-h4">Today</h2>
<p class="nx-body-b2">You have 4 consultations scheduled.</p>
<p class="nx-body-b3">Last updated 5 minutes ago</p>
```

Headings and buttons use Albert Sans; body, labels and inputs use Lato. The full list of classes is in `css/typography.css`.

## Changing tokens

1. Edit `tokens/tokens.json`.
2. Run `python3 scripts/build.py` (Python 3.8+, no dependencies).
3. Commit the regenerated files.

The build also re-syncs the AI rule files from `AGENTS.md` and fails if any component references an undefined token.

## Fonts

Albert Sans and Lato load from Google Fonts. Google only serves Lato at 400 and 700, so Lato Medium (500) and SemiBold (600) fall back to the nearest weight unless you self-host Lato 2.0. See `docs/figma-audit.md`.
