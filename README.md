# simpleterms-ui

Brutalist Win2000/IBM-inspired flat UI kit. React 19 + Tailwind v4 + Radix primitives.
Sharp corners (`--radius: 0`), instant state changes (quiet motion is a switch, below), Gruvbox-tuned warm
off-white light / charcoal dark themes (with the `gb-*` accent palette that flips faded/bright per theme),
IBM Plex Sans typography.

Components: alert, avatar, badge, button, checkbox, checkbox-field, chip-input, collapsible,
copy-button, copy-field, dialog, dropdown-menu, empty-state, field, info-popover, input, label,
log-board, metadata-row, overview-popover, page-header, page-layout, page-size-select, pagination,
panel, popover, radio-field, radio-group, search-input, select, separator, sheet, sidebar, skeleton, stat-card, status-dot,
switch, tab-nav, table, tabs, textarea, tooltip, plus the `cn()` class-merge helper and the hooks `useIsMobile()`,
`usePagination()` and `useCopyToClipboard()`.

## Install

```bash
npm i github:kvooak/simpleterms-ui
# peers
npm i react react-dom radix-ui lucide-react @tanstack/react-router
```

`@tanstack/react-router` is only exercised by `sidebar`, `tab-nav`, and `button` link variants —
install it even if unused so module resolution succeeds.

## Setup (Tailwind v4)

In your main CSS:

```css
@import 'tailwindcss';
@import 'simpleterms-ui/theme.css';
@source '../node_modules/simpleterms-ui/dist';
```

The `@source` directive lets Tailwind scan the kit's class names. Dark mode is class-based:
toggle `.dark` on `<html>`.

## Use

```tsx
import { ActionButton, CopyField, StatCard, PageHeader, cn } from 'simpleterms-ui';
```

## Copying a line

`CopyField` shows a line with its Copy button at the line's end, as one field at every width;
`kind="command"` opens it with a `$` that is drawn and never copied. `CopyButton` is the button
alone, for an id or a link beside other text. A press shows a tick for two seconds and tells a
screen reader. Both try the browser's clipboard, then the older copy through a selection, and
`CopyField` selects its line and says so when both refuse. Pass `label`, `copiedLabel` and
`failedLabel` in the consumer's language. `useCopyToClipboard()` is the state behind them.

## People and notices

`Avatar` shows a person as their initials (one, or two with `initials={2}`), in three sizes, square
or round; a child such as an icon stands in place of the initials. `Alert` is a notice inside the
page in four tones (`error`, `warning`, `success`, `info`), with an optional `title`, `icon` and
`action`; an error interrupts a screen reader and the other tones wait their turn. `StatusDot`
marks a state beside its words: filled or `hollow`, and with `pulse` for something live.

## One of several

`RadioGroup` holds the chosen `value` and is one tab stop, where the arrow keys move and choose. In it,
`RadioField` is a choice with its label as one clickable row, or a bordered tile with `variant="card"`,
and an optional `description` under the label in either. `RadioGroupItem` is the round control alone:
give it an `id` and a `Label`. Name the group with `aria-label` or `aria-labelledby`.

```tsx
<RadioGroup aria-label="Plan" value={plan} onValueChange={setPlan}>
  <RadioField value="free" label="Free" />
  <RadioField value="team" label="Team" description="For up to ten people" />
</RadioGroup>
```

## Touch screens

On a screen pressed with a finger (`pointer: coarse`) every control is 44 px tall: buttons, inputs,
selects and their options, tabs, menu items, sortable headers. A switch, a checkbox, a radio, a chip's
remove button and an expandable row's toggle keep their size and take a 44 px press area. With a
mouse nothing changes. The variant is `touch:` (`touch:h-11`), for a consumer's own controls too.

## Tokens for a page built without the kit

`simpleterms-ui/tokens.css` is plain CSS: the palette in both schemes, the two font stacks, and
the timing of what moves (`--motion-fast`, `--motion-base`, `--motion-slow`, `--ease-out`).
`theme.css` imports it. A page with no Tailwind and no React (a marketing site, an email) links
that one file to take the product's values instead of keeping a copy of them by hand.

## Motion

By default nothing in the kit takes time: a state changes at once. `<html data-motion="quiet">`
lets colours take `--motion-fast` (120 ms) to change and lets a dialog, a sheet, a menu or a
tooltip arrive over `--motion-base` (180 ms). Nothing loops and nothing moves the layout. Where a
person asks their device for less movement the kit is instant again, whatever the page set.

## Design rules

- Single accent hue (Gruvbox aqua `#83a598`); status via `signal-success/warning/error` and the
  `gb-*` accent tokens (`gb-red`, `gb-green`, `gb-yellow`, `gb-blue`, `gb-purple`, `gb-aqua`,
  `gb-orange`, `gb-gray`), which flip to bright variants under `.dark`.
- `text-sm` body, section titles `text-sm uppercase tracking-wider text-foreground/70`.
- Spacing: page headers `px-5 py-3`, toolbars `px-5 py-2.5`, content `px-5 py-4`.
- No shadows (`card-elevated` is intentionally flat), no rounded corners, instant state changes
  unless the page turns quiet motion on.
- One focus treatment: the ring colour on the border and a 1 px ring around it.
- A button moves down 1 px while it is pressed.
- One disabled look: half opacity, on every control. A wrapper that fades (a checkbox field) keeps
  its control from fading a second time.
- A label is `text-sm`, on its own (`Label`) and in a `Field`.
- `Skeleton` is `h-8 w-full` unless given another size.
- `ExpandableRow` opens on a click of the row and by its chevron, which is a button: pass
  `expandLabel` and `collapseLabel` in the consumer's language.

## The second look

The rules above are the classic look, which a page gets when it asks for nothing. `<html data-look="next">`
switches every component to the second look: rounded corners, neutral stone greys with white cards, one soft
shadow for what floats over the page, no capitals. It works beside `.dark`. Without the attribute, or with
another value, nothing differs from the classic look.

```html
<html data-look="next" class="dark">
```

What differs in a value is a token of `tokens.css`, with a Tailwind utility where a component needs one:

| Token | Utility | Classic | Next |
| --- | --- | --- | --- |
| `--shape-control` | `rounded-control` | `0px` | `12px` |
| `--shape-card` | `rounded-card` | `0px` | `18px` |
| `--shape-sheet` | `rounded-t-sheet` and the other sides | `0px` | `24px` |
| `--shape-pill` | `rounded-pill` | `0px` | `999px` |
| `--shape-mark` | `rounded-mark` | `0px` | `6px` |
| `--depth-float` | `shadow-float` | nothing | a soft shadow, and a hairline in the dark |
| `--primary-soft` | `bg-primary-soft` | the value of `--accent` | a tint of the accent, for what is chosen |

The colour tokens keep their names and take new values, all but the accent, the chart colours, `--signal-*` and
`--gb-*`. `--input` is the outline of a field there, at 3 to 1 against a card, so do not fill a surface with it.

What differs in structure takes the `next:` variant, for a consumer's own components too:

```tsx
<h3 className="uppercase tracking-wider next:normal-case next:tracking-normal">Members</h3>
```

- A caller's class replaces a token's (`rounded-full` on a button), and it does not replace a `next:` class.
- A box that a child fills to its corner gives the child `rounded-[calc(var(--shape-card)-1px)]`, inside its border.
- Focus is a 2 px outline in the text colour, 2 px away, on everything that takes focus, in place of the ring.
  Where the box around a control cuts at its edge, `next:-outline-offset-2!` draws it inside the control.
- Coloured words on a tint of their own hue (a soft badge, an alert) are drawn towards the text colour, to
  read at 4.5 to 1.

## License

MIT
