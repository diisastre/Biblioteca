const listeners = new Set();

export function subscribe(callback) {
  listeners.add(callback);

  return () => {
    listeners.delete(callback);
  };
}

export function emit(event) {
  listeners.forEach((listener) => listener(event));
}