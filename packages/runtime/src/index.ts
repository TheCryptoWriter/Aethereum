import { createSignal, createEffect } from '@quantum/signals';

// WARNING: This is a simplified runtime for demonstration purposes.
// The use of `new Function()` for `q-data` is a security risk in production.
// A production-ready version should use a safe JSON parser for data
// and a proper expression parser for event handlers.

function walk(el: Element, callback: (el: Element) => void) {
    callback(el);
    for (const child of el.children) {
        walk(child, callback);
    }
}

function init() {
    const rootElements = document.querySelectorAll('[q-data]');
    rootElements.forEach(el => {
        const dataString = el.getAttribute('q-data') || '{}';
        // SECURITY WARNING: Avoid in production. Use a safe parser.
        const data = new Function(`return ${dataString}`)();
        const scope: Record<string, any> = {};

        for (const key in data) {
            if (typeof data[key] === 'function') {
                scope[key] = data[key].bind(scope);
            } else {
                const [get, set] = createSignal(data[key]);
                Object.defineProperty(scope, key, {
                    get: get,
                    set: set,
                });
            }
        }

        walk(el, (child) => {
            // Process attributes
            for (const { name, value } of child.attributes) {
                // q-on / @
                if (name.startsWith('@') || name.startsWith('q-on:')) {
                    const event = name.split(/[:@]/)[1];
                    const handlerName = value;
                    if (scope[handlerName] && typeof scope[handlerName] === 'function') {
                        child.addEventListener(event, () => scope[handlerName]());
                    } else {
                        console.warn(`[Quantum.js] Handler "${handlerName}" not found or not a function.`);
                    }
                }

                // q-text
                if (name === 'q-text') {
                    createEffect(() => {
                        child.textContent = scope[value];
                    });
                }
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', init);