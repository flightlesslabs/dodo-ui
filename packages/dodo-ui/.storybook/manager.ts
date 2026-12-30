import React from 'react';
import { addons, types, useGlobals } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

const ADDON_ID = 'dodo-ui/theme-toggle';
const TOOL_ID = `${ADDON_ID}/tool`;

const shared = {
  brandTitle: 'Dodo UI',
  brandUrl: 'https://flightlesslabs.github.io/dodo-ui/',
  brandImage: 'https://flightlesslabs.github.io/branding/logo-with-text.png',
  brandTarget: '_self' as const,
  fontBase:
    "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  fontCode: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace",
  appBorderRadius: 8,
  inputBorderRadius: 8,
};

const light = create({
  base: 'light',
  ...shared,
  colorPrimary: '#3e63dd',
  colorSecondary: '#3e63dd',
  appBg: '#fbfbfc',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#e6e7eb',
  textColor: '#1c1f2a',
  textInverseColor: '#ffffff',
  textMutedColor: '#6b7280',
  barTextColor: '#5b6170',
  barHoverColor: '#3e63dd',
  barSelectedColor: '#3e63dd',
  barBg: '#ffffff',
  inputBg: '#ffffff',
  inputBorder: '#d9dbe2',
  inputTextColor: '#1c1f2a',
});

const dark = create({
  base: 'dark',
  ...shared,
  colorPrimary: '#6e8eff',
  colorSecondary: '#6e8eff',
  appBg: '#111318',
  appContentBg: '#17191f',
  appPreviewBg: '#111318',
  appBorderColor: '#2a2e37',
  textColor: '#eceef2',
  textInverseColor: '#111318',
  textMutedColor: '#a0a6b3',
  barTextColor: '#b3b8c4',
  barHoverColor: '#8da5ff',
  barSelectedColor: '#8da5ff',
  barBg: '#17191f',
  inputBg: '#1d2027',
  inputBorder: '#343945',
  inputTextColor: '#eceef2',
});

function ThemeToggleTool() {
  const [globals, updateGlobals] = useGlobals();
  const theme = globals['theme'] === 'dark' ? 'dark' : 'light';
  const isDark = theme === 'dark';

  React.useEffect(() => {
    if (globals['theme'] !== 'light' && globals['theme'] !== 'dark') {
      updateGlobals({ theme: 'light' });
    }
  }, [globals, updateGlobals]);

  React.useEffect(() => {
    addons.setConfig({ theme: isDark ? dark : light });
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    if (document.body) document.body.dataset.theme = theme;
  }, [isDark, theme]);

  return React.createElement(
    'button',
    {
      key: TOOL_ID,
      type: 'button',
      title: isDark ? 'Switch to light mode' : 'Switch to dark mode',
      'aria-label': isDark ? 'Switch to light mode' : 'Switch to dark mode',
      onClick: () => updateGlobals({ theme: isDark ? 'light' : 'dark' }),
      style: {
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: '16px',
        lineHeight: 1,
        padding: '0 6px',
        color: 'inherit',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '28px',
      },
    },
    isDark ? '☀️' : '🌙',
  );
}

addons.setConfig({
  theme: light,
  sidebar: {
    showRoots: true,
  },
});

document.documentElement.dataset.theme = 'light';
document.documentElement.style.colorScheme = 'light';

addons.register(ADDON_ID, () => {
  addons.add(TOOL_ID, {
    title: 'Theme',
    type: types.TOOL,
    match: ({ viewMode }) => viewMode === 'story' || viewMode === 'docs',
    render: () => React.createElement(ThemeToggleTool),
  });
});
