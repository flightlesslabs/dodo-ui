import type { Preview } from '@storybook/svelte-vite';
import '../src/lib/styles/index.scss';
import './docs.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Dodo UI theme',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
    density: {
      name: 'Density',
      description: 'Dodo UI density',
      defaultValue: 'comfortable',
      toolbar: {
        icon: 'unfold',
        items: [
          { value: 'comfortable', title: 'Comfortable' },
          { value: 'compact', title: 'Compact' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    density: 'comfortable',
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme === 'dark' ? 'dark' : 'light';
      const density = context.globals.density === 'compact' ? 'compact' : 'comfortable';

      document.documentElement.dataset.theme = theme;
      document.documentElement.dataset.density = density;
      document.documentElement.style.colorScheme = theme;

      return Story();
    },
  ],
  parameters: {
    layout: 'padded',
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
          ['Introduction', 'Getting Started', 'Theming', 'Tokens'],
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
