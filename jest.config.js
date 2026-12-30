module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|@react-native-masked-view|react-native-.*|use-latest-callback|nanoid|color|color-string|color-name)/)',
  ],
};
