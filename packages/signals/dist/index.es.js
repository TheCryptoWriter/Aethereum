let currentEffect = null;
const effectQueue = /* @__PURE__ */ new Set();
let isBatching = false;
function queueEffects() {
  if (isBatching)
    return;
  isBatching = true;
  Promise.resolve().then(() => {
    for (const effect of effectQueue) {
      effect();
    }
    effectQueue.clear();
    isBatching = false;
  });
}
function createSignal(initialValue) {
  let value = initialValue;
  const subscribers = /* @__PURE__ */ new Set();
  const read = () => {
    if (currentEffect) {
      subscribers.add(currentEffect);
    }
    return value;
  };
  const write = (newValue) => {
    if (value === newValue)
      return;
    value = newValue;
    for (const sub of subscribers) {
      effectQueue.add(sub);
    }
    queueEffects();
  };
  return [read, write];
}
function createEffect(fn) {
  let cleanup;
  const effect = () => {
    if (cleanup)
      cleanup();
    currentEffect = effect;
    cleanup = fn();
    currentEffect = null;
  };
  effect();
}
function createMemo(fn) {
  const [get, set] = createSignal(void 0);
  createEffect(() => {
    set(fn());
  });
  return get;
}
export { createEffect, createMemo, createSignal };
