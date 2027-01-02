import * as React from 'react';
import { cn } from '../lib/utils';

type AvatarSize = 'sm' | 'md' | 'lg';
type AvatarShape = 'square' | 'round';

interface AvatarProps {
  /** The name the initials are taken from. */
  name: string;
  /** One initial, or the first letters of the name's first and last words. */
  initials?: 1 | 2;
  /** 32, 36 or 56 px. */
  size?: AvatarSize;
  shape?: AvatarShape;
  /** Colour and border. */
  className?: string;
  /** Shown in place of the initials: an icon for an agent, say. */
  children?: React.ReactNode;
}

/** The corners of the square shape: a large one takes those of a card. */
const SQUARE_CLASS: Record<AvatarSize, string> = {
  sm: 'rounded-control',
  md: 'rounded-control',
  lg: 'rounded-card',
};

const SIZE_CLASS: Record<AvatarSize, string> = {
  sm: 'size-8 text-xs',
  md: 'size-9 text-sm',
  lg: 'size-14 text-lg',
};

/** The first letters of a name's first and last words, or of its first word alone. */
function getInitials(name: string, count: 1 | 2): string {
  const words = name.trim().split(/\s+/);
  const picked = count === 2 && words.length > 1 ? [words.at(0), words.at(-1)] : [words.at(0)];
  return picked
    .map((word) => Array.from(word ?? '').at(0) ?? '')
    .join('')
    .toUpperCase();
}

/**
 * A person as their initials. It is hidden from a screen reader: the name stands beside it wherever it is used.
 */
function Avatar({ name, initials = 1, size = 'md', shape = 'square', className, children }: AvatarProps) {
  return (
    <span
      data-slot="avatar"
      aria-hidden="true"
      className={cn(
        'border-border bg-muted flex shrink-0 items-center justify-center border font-semibold select-none',
        SIZE_CLASS[size],
        shape === 'round' ? 'rounded-full' : SQUARE_CLASS[size],
        className
      )}
    >
      {children ?? getInitials(name, initials)}
    </span>
  );
}

export { Avatar, getInitials };
export type { AvatarProps, AvatarShape, AvatarSize };
