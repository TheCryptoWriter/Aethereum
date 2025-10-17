import { createSignal, createEffect } from "@quantum/signals";
function html(strings, ...values) {
  return { strings, values };
}
function signal() {
  return function(target, propertyKey) {
    const [get, set] = createSignal(target[propertyKey]);
    Object.defineProperty(target, propertyKey, {
      get,
      set,
      enumerable: true,
      configurable: true
    });
  };
}
class QuantumElement extends HTMLElement {
  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: "open" });
    const constructorStyles = this.constructor.styles;
    if (constructorStyles) {
      const styleSheet = new CSSStyleSheet();
      styleSheet.replaceSync(constructorStyles);
      this._shadowRoot.adoptedStyleSheets = [styleSheet];
    }
  }
  connectedCallback() {
    createEffect(() => {
      const template = this.render();
      const result = template.strings.reduce((acc, str, i) => {
        const value = template.values[i] || "";
        return acc + str + value;
      }, "");
      while (this._shadowRoot.firstChild) {
        this._shadowRoot.removeChild(this._shadowRoot.firstChild);
      }
      const templateEl = document.createElement("template");
      templateEl.innerHTML = result;
      this._shadowRoot.appendChild(templateEl.content.cloneNode(true));
    });
  }
}
export { QuantumElement, html, signal };
