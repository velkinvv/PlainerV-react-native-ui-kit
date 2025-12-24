import { View } from 'react-native';
import { ThemeProvider } from '../src/ThemeProvider';
import { lightColors, lightButtonTheme } from '@plainerV/ui-themes';

const theme = {
  mode: 'LIGHT',
  colors: lightColors,
  buttons: lightButtonTheme,
};

export const decorators = [
  (Story) => (
    <ThemeProvider initialTheme={theme}>
      <View style={{ padding: 20, flex: 1, backgroundColor: '#FFFFFF' }}>
        <Story />
      </View>
    </ThemeProvider>
  ),
];

export const parameters = {
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  backgrounds: {
    default: 'light',
    values: [
      {
        name: 'light',
        value: '#FFFFFF',
      },
      {
        name: 'dark',
        value: '#111827',
      },
    ],
  },
};
