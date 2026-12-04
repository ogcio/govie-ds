import CoreHeaderNav, { type Props } from '@/atoms/header/HeaderNav';

export type HeaderNavProps = Omit<Props, 'styles'> & {
  style?: React.CSSProperties;
};

export default function HeaderNav({ style, ...props }: HeaderNavProps) {
  return <CoreHeaderNav {...props} styles={style as Props['styles']} />;
}
