import type { HTMLAttributes } from 'vue';
import type { Props as CoreProps } from '../atoms/heading/types';

export type Props = /* @vue-ignore */ HTMLAttributes & {
  size?: CoreProps['size'];
};
