import { create } from 'storybook/theming';
import stateSeal from '@massds/mds-assets/dist/state-seal/state-seal-white.svg';
import storybookPackage from '../package.json';

const fontBase = 'var(--mds-text-body-font-family)';
const fontCode = '"SFMono-Regular", Consolas, "Liberation Mono", monospace';
const documentationVersion = storybookPackage.dependencies['@massds/mds-components'];
export const massdsSiteName = `Massachusetts Design System resources`;
const brandTitle = `
  <div style='display:flex;align-items:center;gap:var(--mds-space-2xs);'>
    <img src='${stateSeal}' alt='' style='width:var(--mds-space-xl);height:var(--mds-space-xl);' />
    <div style='display:flex;flex-direction:column;font:var(--mds-text-body-font-weight-bold) var(--mds-text-label-font-size-lg)/var(--mds-text-label-line-height-lg) ${fontBase};'>
      ${massdsSiteName}
      <div style='font:var(--mds-text-body-font-weight) var(--mds-text-label-font-size-sm)/var(--mds-text-label-line-height-sm) ${fontBase};'>(v${documentationVersion})</div>
    </div>
  </div>
`;

// Storybook performs color arithmetic on borders and expects radii in pixels.
const rootStyle = getComputedStyle(document.documentElement);
const token = (name) => rootStyle.getPropertyValue(name).trim();
const radius = parseFloat(token('--mds-radius-sm')) * parseFloat(rootStyle.fontSize);
const controlBorder = token('--mds-border-brand-neutral-mid');

const sharedTheme = {
  fontBase,
  fontCode,
  appBorderRadius: radius,
  inputBorderRadius: radius
};

export const massdsDocsTheme = create({
  ...sharedTheme,
  base: 'light',
  colorPrimary: token('--mds-interactive-brand-primary-mid'),
  colorSecondary: token('--mds-interactive-brand-primary-mid'),
  textColor: token('--mds-content-brand-neutral-default'),
  textMutedColor: token('--mds-content-brand-neutral-muted'),
  appContentBg: token('--mds-background-surface-default'),
  appPreviewBg: token('--mds-background-surface-default'),
  appBorderColor: token('--mds-border-brand-neutral-low'),
  inputBg: token('--mds-base-white'),
  inputBorder: controlBorder,
  inputTextColor: token('--mds-content-brand-neutral-default'),
  buttonBg: token('--mds-base-white'),
  buttonBorder: controlBorder
});

export const massdsManagerTheme = create({
  ...sharedTheme,
  brandTitle,
  brandUrl: './',
  brandTarget: '_blank',
  base: 'dark',
  appBg: 'var(--mds-background-section-brand-primary-highest)',
  colorPrimary: token('--mds-interactive-brand-primary-mid'),
  barBg: token('--mds-background-section-brand-primary-highest'),
  barTextColor: token('--mds-base-inverse'),
  barHoverColor: token('--mds-interactive-brand-primary-lowest'),
  barSelectedColor: token('--mds-interactive-brand-primary-low'),
  textColor: token('--mds-base-inverse'),
  textMutedColor: token('--mds-interactive-brand-primary-lowest')
});

export default massdsDocsTheme;
