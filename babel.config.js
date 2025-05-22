// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'], // Set root to the project directory
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            '@': '.', // Alias '@/' now refers to the project root
          },
        },
      ],
      // Add other plugins here
      'react-native-reanimated/plugin', // Example: if you use reanimated
    ],
  };
};
