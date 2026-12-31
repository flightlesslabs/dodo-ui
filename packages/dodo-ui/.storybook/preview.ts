import type { Preview } from '@storybook/svelte-vite';
import { addons } from 'storybook/preview-api';
import '../src/lib/styles/index.scss';
import './docs.css';

function applyThemeGlobals(globals: Record<string, unknown> = {}) {
  const theme = globals.theme === 'dark' ? 'dark' : 'light';
  const density =
    globals.density === 'compact'
      ? 'compact'
      : globals.density === 'comfortable'
        ? 'comfortable'
        : 'normal';

  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.density = density;
  document.documentElement.style.colorScheme = theme;
  document.body.style.background = theme === 'dark' ? '#111111' : '#ffffff';
  document.body.style.color = theme === 'dark' ? '#e5e7eb' : '#1f2a26';
}

try {
  const channel = addons.getChannel();
  channel.on('globalsUpdated', ({ globals }: { globals: Record<string, unknown> }) => {
    applyThemeGlobals(globals);
  });
} catch {
  // no-op: decorator will still apply theme for stories
}

const preview: Preview = {
  globalTypes: {
    density: {
      name: 'Density',
      description: 'Dodo UI density',
      defaultValue: 'normal',
      toolbar: {
        icon: 'unfold',
        items: [
          { value: 'compact', title: 'Compact' },
          { value: 'normal', title: 'Normal' },
          { value: 'comfortable', title: 'Comfortable' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    density: 'normal',
  },
  decorators: [
    (Story, context) => {
      applyThemeGlobals((context.globals ?? {}) as Record<string, unknown>);
      return Story();
    },
  ],
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'html',
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'soft', value: '#f6fbf9' },
        { name: 'dark', value: '#111111' },
      ],
    },
    options: {
      storySort: {
        order: [
          'Docs',
          ['Introduction', 'Getting Started', 'Theming', 'Components'],
          'Components',
          [
            'Layout',
            ['DodoProvider', 'DodoPreview'],
            'Actions',
            ['Button', 'Link'],
            'Media',
            ['Icon'],
          ],
          'AI',
          ['Reference'],
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
