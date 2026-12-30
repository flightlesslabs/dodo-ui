import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

const theme = create({
  base: 'light',

  brandTitle: 'Dodo UI',
  brandUrl: 'https://flightlesslabs.github.io/dodo-ui/',
  brandImage: 'https://flightlesslabs.github.io/branding/dodo-circle-2.png',
  brandTarget: '_self',

  // Subtle, modern, light
  colorPrimary: '#3e63dd',
  colorSecondary: '#3e63dd',

  // UI
  appBg: '#fbfbfc',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#e6e7eb',
  appBorderRadius: 8,

  // Typography
  fontBase:
    "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  fontCode: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace",

  // Text
  textColor: '#1c1f2a',
  textInverseColor: '#ffffff',
  textMutedColor: '#6b7280',

  // Toolbar
  barTextColor: '#5b6170',
  barHoverColor: '#3e63dd',
  barSelectedColor: '#3e63dd',
  barBg: '#ffffff',

  // Form
  inputBg: '#ffffff',
  inputBorder: '#d9dbe2',
  inputTextColor: '#1c1f2a',
  inputBorderRadius: 8,
});

addons.setConfig({
  theme,
  sidebar: {
    showRoots: true,
  },
});
