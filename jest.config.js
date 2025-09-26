module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(ts|html)$': 'ts-jest',
    '^.+\\.js$': 'babel-jest',
    '^.+\\.stories\\.[jt]sx?$': '@storybook/addon-storyshots/injectFileName',
  },
  moduleFileExtensions: ['ts', 'js', 'html', 'json', 'jsx', 'tsx'],
};
