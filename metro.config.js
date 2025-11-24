const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const { withMonicon } = require('@monicon/metro');

const config = getDefaultConfig(__dirname);

// Configurar SVG transformer
config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
};

config.resolver = {
  ...config.resolver,
  assetExts: config.resolver.assetExts.filter((ext) => ext !== 'svg'),
  sourceExts: [...config.resolver.sourceExts, 'svg'],
};

const configWithNativeWind = withNativeWind(config, { input: './global.css', inlineRem: 16 });

const configWithMonicon = withMonicon(configWithNativeWind, {
  icons: [
    'duo-icons:dashboard',
    'solar:users-group-rounded-bold-duotone',
    'solar:shop-bold-duotone',
    'solar:document-bold-duotone',
    'solar:clipboard-check-bold-duotone',
    'solar:exit-bold-duotone',
    'ic:twotone-info',
  ],
  // Load all icons from the listed collections
  collections: ['radix-icons'],
});

module.exports = configWithMonicon;
