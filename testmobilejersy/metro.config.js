const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Allow importing binary 3D assets (GLB/GLTF)
config.resolver.assetExts = Array.from(
  new Set([...(config.resolver.assetExts || []), 'glb', 'gltf'])
);

// Ensure a single Three.js instance across all imports
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules || {}),
  three: path.resolve(__dirname, 'node_modules/three'),
};

module.exports = config;
