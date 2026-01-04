const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const path = require('path');

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  // モノレポ構造のため、親のnode_modulesのみを監視対象に追加
  watchFolders: [
    path.resolve(__dirname, '../node_modules'),
  ],
  resolver: {
    // モジュール解決時に親ディレクトリのnode_modulesも参照
    // mobile/node_modulesを優先（最初に記述）
    nodeModulesPaths: [
      path.resolve(__dirname, './node_modules'),
      path.resolve(__dirname, '../node_modules'),
    ],
    // 親のnode_modulesにあるreact/react-nativeは無視（mobile/のを使う）
    blockList: [
      new RegExp(`${path.resolve(__dirname, '../node_modules/react-native')}/.*`),
      new RegExp(`${path.resolve(__dirname, '../node_modules/react')}/.*`),
    ],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
