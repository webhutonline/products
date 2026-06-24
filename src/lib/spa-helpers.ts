// SPA Helper Functions
// Replaces server functions for static build

export const isSPA = true;

// Mock server function hook
export function useServerFn<T extends (...args: any[]) => any>(fn: T) {
  return (...args: Parameters<T>): ReturnType<T> => {
    console.warn('[SPA Mode] Server function called but not available in static build');
    return Promise.resolve(null) as ReturnType<T>;
  };
}

// Mock create server function
export function createServerFn() {
  return async () => {
    console.warn('[SPA Mode] Server function called but not available in static build');
    return null;
  };
}
