// Polyfills for Stellar SDK in browser environment
if (typeof window !== 'undefined') {
  if (!window.Buffer) {
    window.Buffer = require('buffer').Buffer;
  }
  if (!window.process) {
    window.process = require('process/browser');
  }
}
