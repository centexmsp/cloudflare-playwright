'use strict';

const { AsyncLocalStorage } = require('async_hooks');

// Node loads this file when the built playwright-core require resolves ./apiCallZone.
// The sibling TypeScript source stays the module used by the Cloudflare package build.
exports.apiCallZone = new AsyncLocalStorage();
