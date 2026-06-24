// Browser shim for Node.js modules
// This prevents server-only code from breaking in browser builds

export const AsyncLocalStorage = class {
  constructor() {}
  run() {}
  getStore() {
    return undefined;
  }
};

export default {
  AsyncLocalStorage,
};
