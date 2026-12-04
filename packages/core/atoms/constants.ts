export type ValueOf<T> = T[keyof T];

export type BreakpointKey = Breakpoint;

export type ResponsiveValue<T> = T | Partial<Record<BreakpointKey, T>>;

export type SpacingScale = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type Size = 'sm' | 'md' | 'lg' | 'xl';
export const Size = {
  SM: 'sm',
  MD: 'md',
  LG: 'lg',
  XL: 'xl',
} as const satisfies Record<string, Size>;

export type MaxWidth = Size | 'default' | '2xl' | 'full';
export const MaxWidth = {
  ...Size,
  DEFAULT: 'default',
  '2XL': '2xl',
  FULL: 'full',
} as const satisfies Record<string, MaxWidth>;

export type Whitespace = 'normal' | 'pre' | 'pre-wrap' | 'break-spaces';
export const Whitespace = {
  NORMAL: 'normal',
  PRE: 'pre',
  PRE_WRAP: 'pre-wrap',
  BREAK_SPACES: 'break-spaces',
} as const satisfies Record<string, Whitespace>;

export type Align = 'start' | 'center' | 'end' | 'justify';
export const Align = {
  START: 'start',
  CENTER: 'center',
  END: 'end',
  JUSTIFY: 'justify',
} as const satisfies Record<string, Align>;

export type Direction = 'row' | 'column';
export const Direction = {
  ROW: 'row',
  COLUMN: 'column',
} as const satisfies Record<string, Direction>;

export type Orientation = 'horizontal' | 'vertical';
export const Orientation = {
  HORIZONTAL: 'horizontal',
  VERTICAL: 'vertical',
} as const satisfies Record<string, Orientation>;

export type AlignItems = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export const AlignItems = {
  START: 'start',
  CENTER: 'center',
  END: 'end',
  STRETCH: 'stretch',
  BASELINE: 'baseline',
} as const satisfies Record<string, AlignItems>;

export type Justify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
export const Justify = {
  START: 'start',
  CENTER: 'center',
  END: 'end',
  BETWEEN: 'between',
  AROUND: 'around',
  EVENLY: 'evenly',
} as const satisfies Record<string, Justify>;

export type Breakpoint = 'base' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export const Breakpoint = {
  BASE: 'base',
  XS: 'xs',
  SM: 'sm',
  MD: 'md',
  LG: 'lg',
  XL: 'xl',
  '2XL': '2xl',
} as const satisfies Record<string, Breakpoint>;

// A surface (banded zone / region / panel) has a role variant and a theme appearance.
export type SurfaceVariant = 'primary' | 'utility';
export const SurfaceVariant = {
  PRIMARY: 'primary',
  UTILITY: 'utility',
} as const satisfies Record<string, SurfaceVariant>;

// Theme of a surface (band / region / panel). Descendants inherit its tone.
export type SurfaceAppearance = 'default' | 'light';
export const SurfaceAppearance = {
  DEFAULT: 'default',
  LIGHT: 'light',
} as const satisfies Record<string, SurfaceAppearance>;

// Tone of an element itself (Button/Link) — the inverse case (dark element on a light
// surface, light on dark). Shared vocabulary; Button/Link own this, not surfaces.
export type Appearance = 'default' | 'dark' | 'light';
export const Appearance = {
  DEFAULT: 'default',
  DARK: 'dark',
  LIGHT: 'light',
} as const satisfies Record<string, Appearance>;
