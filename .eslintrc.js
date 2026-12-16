module.exports = {
  'extends': '@launchpadlab/eslint-config/es6',
  'env': {
    // Defines `globalThis`
    'es2020': true,
  },
  'parserOptions': {
    // Lets eslint-plugin-import parse ESM deps with no Babel config (js-cookie's .mjs)
    'requireConfigFile': false,
  },
}
