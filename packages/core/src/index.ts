import { createSignal, createEffect } from '@quantum/signals';

// A simple html tagged template literal function
export function html(strings: TemplateStringsArray, ...values: any[]): { strings: TemplateStringsArray, values: any[] } {
    return { strings, values };
}

export function signal() {
    return function (target: any, propertyKey: string) {
        const [get, set] = createSignal(target[propertyKey]);
        Object.defineProperty(target, propertyKey, {
            get: get,
            set: set,
            enumerable: true,
            configurable: true,
        });
    }
}

export abstract class QuantumElement extends HTMLElement {
    private _shadowRoot: ShadowRoot;
    static styles?: string;

    constructor() {
        super();
        this._shadowRoot = this.attachShadow({ mode: 'open' });

        // Apply styles
        const constructorStyles = (this.constructor as typeof QuantumElement).styles;
        if (constructorStyles) {
            const styleSheet = new CSSStyleSheet();
            styleSheet.replaceSync(constructorStyles);
            this._shadowRoot.adoptedStyleSheets = [styleSheet];
        }
    }

    connectedCallback() {
        createEffect(() => {
            // This is still a simplified render function. For production, use a library like lit-html.
            const template = this.render();
            const result = template.strings.reduce((acc, str, i) => {
                const value = template.values[i] || '';
                return acc + str + value;
            }, '');
            // Clear and re-append children
            while (this._shadowRoot.firstChild) {
                this._shadowRoot.removeChild(this._shadowRoot.firstChild);
            }
            const templateEl = document.createElement('template');
            templateEl.innerHTML = result;
            this._shadowRoot.appendChild(templateEl.content.cloneNode(true));
        });
    }

    abstract render(): { strings: TemplateStringsArray, values: any[] };
}