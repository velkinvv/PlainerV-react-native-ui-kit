module.exports = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx|mdx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-react-native-web',
  ],
  framework: {
    name: '@storybook/react-native',
    options: {},
  },
  core: {
    builder: '@storybook/builder-webpack5',
  },
  features: {
    interactions: true,
  },
};
