/* Classes of the second look that several components share. Not exported from the kit's index. */

/** A text field: its outline is readable against what it lies on, and in the dark its fill is the card's. */
const NEXT_FIELD =
  'next:border-input next:dark:bg-card next:disabled:bg-muted next:dark:disabled:bg-muted next:dark:aria-invalid:border-destructive';

/** The words on a tint of their own hue, drawn towards the text colour until they read at 4.5 to 1. */
const NEXT_TONE_TEXT = {
  red: 'next:text-[color-mix(in_srgb,var(--gb-red)_65%,var(--foreground))]',
  orange: 'next:text-[color-mix(in_srgb,var(--gb-orange)_65%,var(--foreground))]',
  yellow: 'next:text-[color-mix(in_srgb,var(--gb-yellow)_65%,var(--foreground))]',
  green: 'next:text-[color-mix(in_srgb,var(--gb-green)_65%,var(--foreground))]',
  blue: 'next:text-[color-mix(in_srgb,var(--gb-blue)_65%,var(--foreground))]',
  purple: 'next:text-[color-mix(in_srgb,var(--gb-purple)_65%,var(--foreground))]',
};

export { NEXT_FIELD, NEXT_TONE_TEXT };
