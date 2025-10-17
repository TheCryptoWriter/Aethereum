// The currently running effect
let currentEffect: (() => void) | null = null;

// A set of effects to run
const effectQueue = new Set<() => void>();
let isBatching = false;

function queueEffects() {
    if (isBatching) return;
    isBatching = true;
    Promise.resolve().then(() => {
        for (const effect of effectQueue) {
            effect();
        }
        effectQueue.clear();
        isBatching = false;
    });
}

/**
 * Creates a reactive signal.
 * @param initialValue The initial value of the signal.
 * @returns A tuple containing a getter and a setter function.
 */
export function createSignal<T>(initialValue: T): [() => T, (newValue: T) => void] {
  let value = initialValue;
  const subscribers = new Set<() => void>();

  const read = (): T => {
    if (currentEffect) {
      subscribers.add(currentEffect);
    }
    return value;
  };

  const write = (newValue: T) => {
    if (value === newValue) return;
    value = newValue;
    for (const sub of subscribers) {
        effectQueue.add(sub);
    }
    queueEffects();
  };

  return [read, write];
}

/**
 * Creates a reactive effect that re-runs when its dependencies change.
 * @param fn The function to run as an effect.
 */
export function createEffect(fn: () => void) {
    let cleanup: (() => void) | void;
    const effect = () => {
        if (cleanup) cleanup();
        currentEffect = effect;
        cleanup = fn();
        currentEffect = null;
    };
    effect();
}

/**
 * Creates a computed signal that derives its value from other signals.
 * @param fn The function to compute the value.
 * @returns A getter function for the computed value.
 */
export function createMemo<T>(fn: () => T): () => T {
    const [get, set] = createSignal<T | undefined>(undefined);
    createEffect(() => {
        set(fn());
    });
    return get as () => T;
}