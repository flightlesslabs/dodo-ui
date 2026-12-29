import type { Preview } from '@storybook/svelte-vite';
import '../src/lib/styles/index.scss';

const preview: Preview = {
  decorators: [
    (Story) => {
      document.documentElement.dataset.theme = 'light';
      document.documentElement.style.colorScheme = 'light';
      return Story();
    },
  ],
  parameters: {
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#111111' },
      ],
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
