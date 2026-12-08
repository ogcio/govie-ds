import type { Meta, StoryObj } from '@storybook/vue3-vite';
import * as stories from '../../atoms/storybook/Footer.meta';
import argTypes from '../../atoms/storybook/argTypes';
import { Divider, Footer, FooterLogo, type FooterProps, FooterSection, Grid, H4, Link, Stack, Text } from '../../index';
import { BlueskyIcon, FacebookIcon, LinkedinIcon, XIcon } from '../../icons';
import { LogoGoldGreen } from '../../logos';
import { withPreventNavigation } from '../utils';

const meta: Meta = {
  ...stories.meta,
  title: 'Navigation/Footer/Footer',
  component: Footer,
  decorators: [withPreventNavigation],
  argTypes: {
    ...stories.meta.argTypes,
    class: {
      ...argTypes.class,
      table: { type: { summary: 'string | object | array' } },
    },
    style: {
      ...argTypes.style,
      table: { type: { summary: 'string | object | array' } },
    },
    attributes: {
      name: 'Attributes',
      control: false,
      description: 'This component also supports all native `<footer>` HTML attributes.',
      table: { type: { summary: 'HTMLAttributes' } },
    },
    // Native attributes on the `<footer>`, covered by the "Attributes" row.
    id: { table: { disable: true } },
    ariaLabel: { table: { disable: true } },
    ariaLabelledBy: { table: { disable: true } },
    dataTestId: { table: { disable: true } },
  },
  parameters: {
    ...stories.meta.parameters,
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<FooterProps>;

export const CompleteFooter: Story = {
  ...stories.CompleteFooter,
  render: (args) => ({
    components: {
      BlueskyIcon,
      Divider,
      FacebookIcon,
      Footer,
      FooterLogo,
      FooterSection,
      Grid,
      H4,
      LinkedinIcon,
      Link,
      LogoGoldGreen,
      Stack,
      Text,
      XIcon,
    },
    setup: () => ({ args }),
    template: `
      <Footer
        :id="args.id"
        :aria-label="args.ariaLabel"
        :aria-labelledby="args.ariaLabelledBy"
        :class="args.class"
        :style="args.style"
        :data-testid="args.dataTestId"
      >
        <FooterSection variant="primary" class="gi-text-black" data-testid="footer-section-primary">
          <Grid container :columns="{ base: 4, md: 8, lg: 12 }" :gap="4">
            <Grid :size="{ base: 4, md: 4, lg: 3 }">
              <H4 class="gi-my-4">Services</H4>
              <Divider class="gi-my-4" />
              <ul role="list" class="gi-space-y-2">
                <li>
                  <Link variant="inline" appearance="inherit" href="/services/public-services">Public Services</Link>
                </li>
                <li>
                  <Link variant="inline" appearance="inherit" href="/services/business-services">Business Services</Link>
                </li>
                <li>
                  <Link variant="inline" appearance="inherit" href="/services/online-services">Online Services</Link>
                </li>
              </ul>
            </Grid>
            <Grid :size="{ base: 4, md: 4, lg: 3 }">
              <H4 class="gi-my-4">Departments</H4>
              <Divider class="gi-my-4" />
              <ul role="list" class="gi-space-y-2">
                <li>
                  <Link variant="inline" appearance="inherit" href="/departments/health">Department of Health</Link>
                </li>
                <li>
                  <Link variant="inline" appearance="inherit" href="/departments/education">Department of Education</Link>
                </li>
                <li>
                  <Link variant="inline" appearance="inherit" href="/departments/finance">Department of Finance</Link>
                </li>
              </ul>
            </Grid>
            <Grid :size="{ base: 4, md: 4, lg: 3 }">
              <H4 class="gi-my-4">Publications</H4>
              <Divider class="gi-my-4" />
              <ul role="list" class="gi-space-y-2">
                <li>
                  <Link variant="inline" appearance="inherit" href="/publications/reports">Reports</Link>
                </li>
                <li>
                  <Link variant="inline" appearance="inherit" href="/publications/statistics">Statistics</Link>
                </li>
                <li>
                  <Link variant="inline" appearance="inherit" href="/publications/legislation">Legislation</Link>
                </li>
              </ul>
            </Grid>
            <Grid :size="{ base: 4, md: 4, lg: 3 }">
              <H4 class="gi-my-4">Contact</H4>
              <Divider class="gi-my-4" />
              <ul role="list" class="gi-space-y-2">
                <li>
                  <Link variant="inline" appearance="inherit" href="/contact/find-an-office">Find an Office</Link>
                </li>
                <li>
                  <Link variant="inline" appearance="inherit" href="/contact/phone-directory">Phone Directory</Link>
                </li>
                <li>
                  <Link variant="inline" appearance="inherit" href="/contact/feedback">Feedback</Link>
                </li>
              </ul>
            </Grid>
          </Grid>
          <Divider class="gi-my-8" />
          <Stack :direction="{ base: 'column', md: 'row' }" :gap="6">
            <Stack direction="column" :gap="6">
              <Stack :direction="{ base: 'column', md: 'row' }" :gap="4" wrap>
                <Link variant="inline" appearance="inherit" href="/about-us">About Us</Link>
                <Link variant="inline" appearance="inherit" href="/contact">Contact</Link>
                <Link variant="inline" appearance="inherit" href="/sitemap">Sitemap</Link>
                <Link variant="inline" appearance="inherit" href="/privacy-policy">Privacy Policy</Link>
                <Link variant="inline" appearance="inherit" href="/terms-of-service">Terms of Service</Link>
                <Link variant="inline" appearance="inherit" href="/careers">Careers</Link>
                <Link variant="inline" appearance="inherit" href="/blog">Blog</Link>
                <Link variant="inline" appearance="inherit" href="/faq">FAQ</Link>
                <Link variant="inline" appearance="inherit" href="/support">Support</Link>
                <Link variant="inline" appearance="inherit" href="/press">Press</Link>
                <Link variant="inline" appearance="inherit" href="/partners">Partners</Link>
                <Link variant="inline" appearance="inherit" href="/investors">Investors</Link>
                <Link variant="inline" appearance="inherit" href="/events">Events</Link>
              </Stack>
              <ul role="list" aria-label="Social media" class="gi-flex gi-gap-4">
                <li>
                  <Link class="gi-inline-flex" appearance="inherit" href="#" aria-label="Gov.ie on X"><XIcon /></Link>
                </li>
                <li>
                  <Link class="gi-inline-flex" appearance="inherit" href="#" aria-label="Gov.ie on Facebook"><FacebookIcon /></Link>
                </li>
                <li>
                  <Link class="gi-inline-flex" appearance="inherit" href="#" aria-label="Gov.ie on Bluesky"><BlueskyIcon /></Link>
                </li>
                <li>
                  <Link class="gi-inline-flex" appearance="inherit" href="#" aria-label="Gov.ie on LinkedIn"><LinkedinIcon /></Link>
                </li>
              </ul>
            </Stack>
            <FooterLogo data-testid="footer-logo">
              <LogoGoldGreen :size="181" label="Gov.ie Logo" />
            </FooterLogo>
          </Stack>
        </FooterSection>
        <FooterSection variant="utility" data-testid="footer-section-utility">
          <Stack wrap :direction="{ base: 'column', md: 'row' }" :gap="4" justify="center" align="center">
            <Link variant="inline" appearance="inherit" href="/privacy-policy">Privacy Policy</Link>
            <Link variant="inline" appearance="inherit" href="/cookies">Cookies</Link>
            <Link variant="inline" appearance="inherit" href="/accessibility">Accessibility</Link>
            <Link variant="inline" appearance="inherit" href="/terms-of-use">Terms of Use</Link>
            <Text size="sm">© 2026 Design System of Government of Ireland.</Text>
          </Stack>
        </FooterSection>
      </Footer>
    `,
  }),
};
