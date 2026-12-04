export type Size = 'xl' | 'lg' | 'md' | 'sm' | 'xs' | '2xs';
export const Size = {
  XL: 'xl',
  LG: 'lg',
  MD: 'md',
  SM: 'sm',
  XS: 'xs',
  XXS: '2xs',
} as const satisfies Record<string, Size>;

export type Props = {
  id?: string;
  size?: Size;
  className?: string;
  children?: any;
  dataTestId?: string;
};
