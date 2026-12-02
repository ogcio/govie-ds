# Government of Ireland Design System

The Government of Ireland Design System is an open-source design system developed by the Office of the Government Chief Information
Officer (OGCIO). It provides tools for design and development, along with resources and guidelines to help teams create consistent,
accessible, and user-centred digital services across government.

<br/>
<a href="https://github.com/ogcio/govie-ds/blob/main/docs/overview.md"><img src="./assets/docs/icon_project_overview.png" width="48" height="48" alt="" hspace="10" /></a>
<a href="https://github.com/ogcio/govie-ds/blob/main/docs/technical.md"><img src="./assets/docs/icon_technical_reference.png" width="48" height="48" alt="" hspace="10" /></a>
<a href="https://ds.services.gov.ie/storybook-react/"><img src="./assets/docs/icon_react.png" width="48" height="48" alt="" hspace="10"/></a>
<a href="https://ds.services.gov.ie/storybook/angular/"><img src="./assets/docs/icon_angular.png" width="48" height="48" alt="" hspace="10"/></a>
<a href="https://ds.services.gov.ie/storybook-html/"><img src="./assets/docs/icon_html.png" width="48" height="48" alt="" hspace="10" /></a>
<a href="https://ds.services.gov.ie/components/"><img src="./assets/docs/icon_components.png" width="48" height="48" alt="" hspace="10" /></a>
<br/>
<br/>

**[Project Overview](https://github.com/ogcio/govie-ds/blob/main/docs/overview.md)**  
Introduction to the Government of Ireland Design System, its goals, and scope.

**[Technical Reference](https://github.com/ogcio/govie-ds/blob/main/docs/technical.md)**  
Technical setup, architecture, and implementation details.

**[React Storybook](https://ds.services.gov.ie/storybook-react/)**  
Interactive documentation for React components.

**[Angular Storybook](https://ds.services.gov.ie/storybook/angular/)**  
Interactive documentation for Angular components.

**[Vue Storybook](https://ds.services.gov.ie/storybook/vue/)**  
Interactive documentation for Vue components.

**[HTML Storybook](https://ds.services.gov.ie/storybook-html/)**  
Interactive documentation for HTML components.

**[Available Components](https://ds.services.gov.ie/components/)**  
Complete catalogue of available components.

## Design

The Government of Ireland Design System uses Figma as its primary design tool, helping teams maintain consistency across government
platforms and services. Design tokens and variables are centrally managed and available for direct use in Figma.

<br/>
<a href="packages/design/README.md"><img src="./assets/docs/icon_design.png" width="48" height="48" alt="" hspace="10" /></a>
<a href="packages/design/figma/README.md"><img src="./assets/docs/icon_figma.png" width="48" height="48" alt="" hspace="10" /></a>
<br/>
<br/>

**[Design](packages/design/README.md)**  
Design packages, tools, and tokens for building and theming the design system.

**[Figma](packages/design/figma/README.md)**  
Tools and resources for designing in Figma.

## Packages

This project includes the following packages that are publicly available on npm:

- [`@ogcio/design-system-react`](packages/react/README.md) - A library of UI components for government platforms in React.
- [`@ogcio/design-system-angular`](packages/angular/README.md) - A library of UI components for government platforms in Angular.
- [`@ogcio/design-system-vue`](packages/vue/README.md) - A library of UI components for government platforms in Vue.
- [`@ogcio/design-system-tokens`](packages/design/tokens/README.md) - A library of design tokens for consistent styling across government
  platforms.
- [`@ogcio/design-system-tailwind`](packages/design/tailwind/README.md) - A Tailwind CSS integration for the Government of Ireland Design
  System, providing utility-first styling options for rapid UI development.
- [`@ogcio/theme-govie`](packages/themes/govie/README.md) - A theme package for the Government of Ireland Design System, providing
  predefined styles and components tailored for the Govie platform.

## Getting started

```bash
corepack enable
pnpm install
pnpm ds
```

## Scripts

| Script                       | Description                             |
|------------------------------|-----------------------------------------|
| `pnpm docs`                  | Launch documentation site (Next.js)     |
| `pnpm storybook:react`       | Launch React components Storybook       |
| `pnpm storybook:html`        | Launch HTML components Storybook        |
| `pnpm storybook:angular`     | Launch Angular components Storybook     |
| `pnpm storybook:vue`         | Launch Vue components Storybook         |
| `pnpm examples:vite`         | Run Vite example                        |
| `pnpm examples:nextjs`       | Run Next.js example                     |
| `pnpm examples:angular`      | Run Angular example                     |
| `pnpm examples:vue`          | Run Vue example                         |
| `pnpm examples:html`         | Run HTML example                        |
| `pnpm format:check`          | Check formatting on all projects        |
| `pnpm lint`                  | Check linting on all projects           |
| `pnpm test`                  | Run tests on all projects               |
| `pnpm gen:licenses`          | Generate third-party licenses report    |

## Generate third-party licenses report

This repository includes a helper script that produces a markdown report of all third‑party dependency licenses.

Prerequisites:

- jq (`brew install jq`)

```bash
pnpm gen:licenses
```

You can also run the script directly:

```bash
sh ./scripts/licenses.sh
```

This generates `LICENSES.md` with a table of package name, version, and license for all dependencies.

## Testing

A comprehensive testing strategy is employed to ensure the stability and visual integrity of components:
- **Unit Testing**: Verifying core logic and behaviours using Vitest.
- **Interaction Testing**: Testing user interactions within Storybook using Play functions.
- **Visual Regression**: Capturing and comparing snapshots via Chromatic and Playwright.

For full guidance, including local execution instructions and CI/CD integration, see the [Testing Strategy](./docs/testing.md).

## Contributing

Contributions are welcome within defined constraints.

Before opening an issue or pull request, please read:
- [CONTRIBUTING.md](./CONTRIBUTING.md) — contribution scope, criteria, and process
- [GOVERNANCE.md](./GOVERNANCE.md) — decision-making authority and fraud safeguards
- [SECURITY.md](./SECURITY.md) — reporting vulnerabilities

Acceptance of contributions is at the discretion of the maintainers.

## Thanks

<a href="https://www.chromatic.com/"><img src="https://user-images.githubusercontent.com/321738/84662277-e3db4f80-af1b-11ea-88f5-91d67a5e59f6.png" width="153" height="30" alt="Chromatic" /></a>

Thanks to [Chromatic](https://www.chromatic.com/) for providing the visual testing platform that helps us review UI changes and catch visual
regressions.

This project is tested with [BrowserStack](https://www.browserstack.com/).
