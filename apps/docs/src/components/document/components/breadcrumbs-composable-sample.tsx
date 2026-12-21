import { HomeIcon } from '@ogcio/design-system-react/icons';
import {
  BreadcrumbEllipsis,
  BreadcrumbLink,
  Breadcrumbs,
} from '@ogcio/design-system-react/next';

export const BreadcrumbsComposableSample = () => (
  <Breadcrumbs ariaLabel="Breadcrumbs">
    <BreadcrumbLink href="#" ariaLabel="Home">
      <HomeIcon />
    </BreadcrumbLink>
    <BreadcrumbEllipsis />
    <BreadcrumbLink href="#">Travel</BreadcrumbLink>
    <BreadcrumbLink href="#" current>
      Documentation
    </BreadcrumbLink>
  </Breadcrumbs>
);
