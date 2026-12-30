'use strict';

// Re-export the playwright-core zone so Node and the Cloudflare wrappers share one store.
exports.apiCallZone = require('../../../playwright-core/lib/client/apiCallZone').apiCallZone;
