import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

const theme = create({
  base: 'light',

  brandTitle: 'Dodo UI',
  brandUrl: 'https://flightlesslabs.github.io/dodo-ui/',
  brandImage: 'https://flightlesslabs.github.io/branding/dodo-circle-2.png',
  brandTarget: '_self',

  // Playful but clean
  colorPrimary: '#11855d', // dodo green
  colorSecondary: '#1f66d1', // dodo blue

  // UI
  appBg: '#fbfdfc',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#dbe7e2',
  appBorderRadius: 12,

  // Typography
  fontBase:
    "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  fontCode: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace",

  // Text
  textColor: '#1f2a26',
  textInverseColor: '#ffffff',
  textMutedColor: '#5f726a',

  // Toolbar
  barTextColor: '#42544d',
  barHoverColor: '#11855d',
  barSelectedColor: '#1f66d1',
  barBg: '#f6fbf9',

  // Form
  inputBg: '#ffffff',
  inputBorder: '#cfe0d8',
  inputTextColor: '#1f2a26',
  inputBorderRadius: 10,
});

addons.setConfig({
  theme,
  sidebar: {
    showRoots: true,
  },
});
