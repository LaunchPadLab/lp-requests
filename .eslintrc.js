module.exports = {
  'extends': '@launchpadlab/eslint-config/es6',
  'env': {
    // Defines `globalThis`
    'es2020': true,
  },
  'parserOptions': {
    // Allow eslint-plugin-import to parse ESM dependencies (e.g. js-cookie's
    // .mjs build), which have no Babel config of their own.
    'requireConfigFile': false,
  },
}
