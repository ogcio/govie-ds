import includes from 'lodash/includes';
import isPlainObject from 'lodash/isPlainObject';
import values from 'lodash/values';
import { Align, AlignItems, Breakpoint, Justify, MaxWidth, Orientation, Size, Whitespace } from './constants';
import type { BreakpointKey, ResponsiveValue } from './constants';

export const getSize = (x: (typeof Size)[keyof typeof Size] | undefined) => clamp(x, Size, Size.MD);

export const getWhitespace = (x: (typeof Whitespace)[keyof typeof Whitespace] | undefined) =>
  clamp(x, Whitespace, Whitespace.NORMAL);

export const getAlign = (x: (typeof Align)[keyof typeof Align] | undefined) => clamp(x, Align, Align.START);

export const getAlignItems = (x: (typeof AlignItems)[keyof typeof AlignItems] | undefined) =>
  clamp(x, AlignItems, AlignItems.START);

export const getJustify = (x: (typeof Justify)[keyof typeof Justify] | undefined) => clamp(x, Justify, Justify.START);

export const getOrientation = (x: (typeof Orientation)[keyof typeof Orientation] | undefined) =>
  clamp(x, Orientation, Orientation.HORIZONTAL);

export const getMaxWidth = (x: (typeof MaxWidth)[keyof typeof MaxWidth] | undefined) =>
  clamp(x, MaxWidth, MaxWidth.DEFAULT);

/**
 * Validates a string value against an `as const` enum object.
 * Returns the value if it matches, otherwise falls back to the default.
 */
export function clamp<T extends Record<string, string>>(
  value: string | undefined,
  options: T,
  defaultValue: T[keyof T],
): T[keyof T] {
  return includes(values(options), value) ? (value as T[keyof T]) : defaultValue;
}

/**
 * Converts a responsive value into a breakpoint-prefixed Tailwind class string.
 * The `prefix` param is ready to concatenate (`""` for base, `"md:"` for md, etc.).
 */
export const resolveResponsive = <T>(
  value: ResponsiveValue<T>,
  toClass: (value: T, prefix: string) => string,
): string => {
  if (!value) {
    return '';
  }

  const entries: Partial<Record<BreakpointKey, T>> = isPlainObject(value)
    ? (value as Partial<Record<BreakpointKey, T>>)
    : { [Breakpoint.BASE]: value as T };

  return values(Breakpoint)
    .filter((bp) => bp in entries)
    .map((bp) => toClass(entries[bp] as T, bp === Breakpoint.BASE ? '' : `${bp}:`))
    .join(' ');
};

export const getDownload = (x: string | boolean | undefined) => (x === true || x === '' ? '' : x || undefined);

export const isAriaHidden = (x: boolean | 'true' | 'false' | undefined) => x === true || x === 'true';
