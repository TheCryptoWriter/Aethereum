import { createSignal, createEffect } from "@quantum/signals";
function walk(el, callback) {
  callback(el);
  for (const child of el.children) {
    walk(child, callback);
  }
}
function init() {
  const rootElements = document.querySelectorAll("[q-data]");
  rootElements.forEach((el) => {
    const dataString = el.getAttribute("q-data") || "{}";
    const data = new Function(`return ${dataString}`)();
    const scope = {};
    for (const key in data) {
      if (typeof data[key] === "function") {
        scope[key] = data[key].bind(scope);
      } else {
        const [get, set] = createSignal(data[key]);
        Object.defineProperty(scope, key, {
          get,
          set
        });
      }
    }
    walk(el, (child) => {
      for (const { name, value } of child.attributes) {
        if (name.startsWith("@") || name.startsWith("q-on:")) {
          const event = name.split(/[:@]/)[1];
          const handlerName = value;
          if (scope[handlerName] && typeof scope[handlerName] === "function") {
            child.addEventListener(event, () => scope[handlerName]());
          } else {
            console.warn(`[Quantum.js] Handler "${handlerName}" not found or not a function.`);
          }
        }
        if (name === "q-text") {
          createEffect(() => {
            child.textContent = scope[value];
          });
        }
      }
    });
  });
}
document.addEventListener("DOMContentLoaded", init);
