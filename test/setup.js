// Global test setup.
// We assume the library consumer has async/await enabled
import '@babel/polyfill'
import mockFetch from './support/mock-fetch'

// jsdom has no fetch, and tests must not reach the network
globalThis.fetch = mockFetch
