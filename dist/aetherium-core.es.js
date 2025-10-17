import { css, LitElement, html } from "lit";
import { property, customElement, query, state } from "lit/decorators.js";
var __defProp$7 = Object.defineProperty;
var __getOwnPropDesc$7 = Object.getOwnPropertyDescriptor;
var __decorateClass$7 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$7(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$7(target, key, result);
  return result;
};
const buttonStyles = css`
    :host {
        display: inline-block;
    }
    .btn {
      display: inline-block;
      padding: var(--aeth-space-3) var(--aeth-space-5);
      font-family: var(--aeth-font-family-heading);
      font-weight: var(--aeth-font-weight-bold);
      text-align: center;
      text-decoration: none;
      vertical-align: middle;
      cursor: pointer;
      user-select: none;
      background-color: var(--aeth-color-accent-primary);
      color: var(--aeth-color-primary);
      border: var(--aeth-border-width) solid transparent;
      border-radius: var(--aeth-border-radius-md);
      transition: all var(--aeth-transition-duration) var(--aeth-transition-timing);
      min-height: 24px; /* WCAG 2.5.8 Target Size */
      min-width: 24px; /* WCAG 2.5.8 Target Size */
    }

    .btn:hover {
      background-color: hsl(var(--aeth-color-accent-primary-hsl), 0.8);
    }

    .btn:focus, .btn:focus-visible {
      outline: 3px solid var(--aeth-color-accent-primary);
      outline-offset: 2px;
    }

    .btn--secondary {
      background-color: var(--aeth-color-accent-secondary);
      color: var(--aeth-color-primary);
    }

    .btn--secondary:hover {
      background-color: hsl(var(--aeth-color-accent-secondary-hsl), 0.8);
    }

    .btn--secondary:focus, .btn--secondary:focus-visible {
      outline-color: var(--aeth-color-accent-secondary);
    }

    .btn--outline {
      background-color: transparent;
      border-color: var(--aeth-color-accent-primary);
      color: var(--aeth-color-accent-primary);
    }

    .btn--outline:hover {
      background-color: var(--aeth-color-accent-primary);
      color: var(--aeth-color-primary);
    }

    .btn[disabled] {
        opacity: 0.5;
        cursor: not-allowed;
    }

    :host([glow]) .btn:hover,
    :host([glow]) .btn:focus,
    :host([glow]) .btn:focus-visible {
        box-shadow: var(--aeth-shadow-glow-primary);
    }

    :host([glow]) .btn--secondary:hover,
    :host([glow]) .btn--secondary:focus,
    :host([glow]) .btn--secondary:focus-visible {
        box-shadow: var(--aeth-shadow-glow-secondary);
    }
`;
let AethButton = class extends LitElement {
  constructor() {
    super(...arguments);
    this.variant = "primary";
    this.disabled = false;
    this.glow = false;
  }
  render() {
    const classes = {
      btn: true,
      "btn--secondary": this.variant === "secondary",
      "btn--outline": this.variant === "outline"
    };
    return html`
      <button class="${Object.keys(classes).filter((k) => classes[k]).join(" ")}" ?disabled=${this.disabled}>
        <slot></slot>
      </button>
    `;
  }
};
AethButton.styles = buttonStyles;
__decorateClass$7([
  property({ type: String })
], AethButton.prototype, "variant", 2);
__decorateClass$7([
  property({ type: Boolean, reflect: true })
], AethButton.prototype, "disabled", 2);
__decorateClass$7([
  property({ type: Boolean, reflect: true })
], AethButton.prototype, "glow", 2);
AethButton = __decorateClass$7([
  customElement("aeth-button")
], AethButton);
var __defProp$6 = Object.defineProperty;
var __getOwnPropDesc$6 = Object.getOwnPropertyDescriptor;
var __decorateClass$6 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$6(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$6(target, key, result);
  return result;
};
const inputStyles = css`
    :host {
        display: block;
    }
    .form__group {
      margin-bottom: var(--aeth-space-4);
      padding: var(--aeth-space-2);
      border-left: 3px solid transparent;
      transition: all var(--aeth-transition-duration) var(--aeth-transition-timing);
    }

    .form__label {
      display: block;
      margin-bottom: var(--aeth-space-2);
      font-weight: var(--aeth-font-weight-bold);
      color: var(--aeth-color-text-muted);
    }

    .form__input {
      display: block;
      width: 100%;
      padding: var(--aeth-space-3) var(--aeth-space-4);
      background-color: var(--aeth-color-primary);
      border: var(--aeth-border-width) solid var(--aeth-color-secondary);
      border-radius: var(--aeth-border-radius-md);
      color: var(--aeth-color-text-base);
      transition: border-color var(--aeth-transition-duration) var(--aeth-transition-timing), box-shadow var(--aeth-transition-duration) var(--aeth-transition-timing);
    }

    .form__input:focus {
      outline: none;
      border-color: var(--aeth-color-accent-primary);
      box-shadow: var(--aeth-shadow-glow-primary);
    }

    :host([invalid]) .form__group {
      border-left: 3px solid var(--aeth-color-accent-negative);
      background-color: hsla(var(--aeth-color-accent-negative-hsl), 0.1);
    }

    :host([invalid]) .form__label {
      color: var(--aeth-color-accent-negative);
    }
`;
let AethInput = class extends LitElement {
  constructor() {
    super(...arguments);
    this.label = "";
    this.value = "";
    this.placeholder = "";
    this.disabled = false;
    this.invalid = false;
  }
  render() {
    return html`
      <div class="form__group">
        <label for="input" class="form__label">${this.label}</label>
        <input
          type="text"
          id="input"
          class="form__input"
          .value=${this.value}
          .placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?aria-invalid=${this.invalid}
          @input=${this._onInput}
          @change=${this._onChange}
        />
      </div>
    `;
  }
  _onInput(e) {
    this.value = e.target.value;
    this.dispatchEvent(new CustomEvent("input", { detail: this.value, bubbles: true, composed: true }));
  }
  _onChange(e) {
    this.value = e.target.value;
    this.dispatchEvent(new CustomEvent("change", { detail: this.value, bubbles: true, composed: true }));
  }
};
AethInput.styles = inputStyles;
__decorateClass$6([
  property({ type: String })
], AethInput.prototype, "label", 2);
__decorateClass$6([
  property({ type: String })
], AethInput.prototype, "value", 2);
__decorateClass$6([
  property({ type: String })
], AethInput.prototype, "placeholder", 2);
__decorateClass$6([
  property({ type: Boolean, reflect: true })
], AethInput.prototype, "disabled", 2);
__decorateClass$6([
  property({ type: Boolean, reflect: true })
], AethInput.prototype, "invalid", 2);
AethInput = __decorateClass$6([
  customElement("aeth-input")
], AethInput);
var __defProp$5 = Object.defineProperty;
var __getOwnPropDesc$5 = Object.getOwnPropertyDescriptor;
var __decorateClass$5 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$5(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$5(target, key, result);
  return result;
};
const modalStyles = css`
    :host {
        display: none;
    }
    :host([open]) {
        display: flex;
        position: fixed;
        z-index: 1000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        overflow: auto;
        background-color: hsla(var(--aeth-color-primary-hsl), 0.7);
        backdrop-filter: blur(10px);
        align-items: center;
        justify-content: center;
    }

    .modal__dialog {
      position: relative;
      background-color: var(--aeth-color-secondary);
      padding: var(--aeth-space-6);
      border: var(--aeth-border-width) solid var(--aeth-color-accent-secondary);
      border-radius: var(--aeth-border-radius-lg);
      box-shadow: var(--aeth-shadow-lg), var(--aeth-shadow-glow-secondary);
      max-width: 600px;
      width: 90%;
    }

    .modal__header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--aeth-space-4);
    }

    .modal__title {
      font-size: var(--aeth-font-size-xl);
      margin-bottom: 0;
    }

    .modal__close {
      background: none;
      border: none;
      color: var(--aeth-color-text-muted);
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }

    .modal__close:hover {
      color: var(--aeth-color-text-base);
    }
`;
let AethModal = class extends LitElement {
  constructor() {
    super(...arguments);
    this.open = false;
    this.heading = "";
    this._previouslyFocusedElement = null;
  }
  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("keydown", this._handleKeyDown);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener("keydown", this._handleKeyDown);
  }
  updated(changedProperties) {
    var _a;
    if (changedProperties.has("open")) {
      if (this.open) {
        this._previouslyFocusedElement = document.activeElement;
        this.updateComplete.then(() => this._dialog.focus());
      } else {
        (_a = this._previouslyFocusedElement) == null ? void 0 : _a.focus();
      }
    }
  }
  _handleKeyDown(e) {
    if (e.key === "Escape") {
      this.close();
    }
    if (e.key === "Tab") {
      this._trapFocus(e);
    }
  }
  _trapFocus(e) {
    const focusableElements = this._dialog.querySelectorAll(
      'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        last.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  }
  close() {
    this.open = false;
    this.dispatchEvent(new CustomEvent("aeth-close", { bubbles: true, composed: true }));
  }
  render() {
    return html`
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="title"
        tabindex="-1"
        class="modal__dialog"
      >
        <div class="modal__header">
          <h2 id="title" class="modal__title">${this.heading}</h2>
          <button class="modal__close" @click=${this.close} aria-label="Close">&times;</button>
        </div>
        <div class="modal__body">
          <slot></slot>
        </div>
        <footer class="modal__footer">
            <slot name="footer"></slot>
        </footer>
      </div>
    `;
  }
};
AethModal.styles = modalStyles;
__decorateClass$5([
  property({ type: Boolean, reflect: true })
], AethModal.prototype, "open", 2);
__decorateClass$5([
  property({ type: String })
], AethModal.prototype, "heading", 2);
__decorateClass$5([
  query('[role="dialog"]')
], AethModal.prototype, "_dialog", 2);
AethModal = __decorateClass$5([
  customElement("aeth-modal")
], AethModal);
var __defProp$4 = Object.defineProperty;
var __getOwnPropDesc$4 = Object.getOwnPropertyDescriptor;
var __decorateClass$4 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$4(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$4(target, key, result);
  return result;
};
const tabsStyles = css`
    :host {
        display: block;
    }
    .tab-list {
        display: flex;
        border-bottom: var(--aeth-border-width) solid var(--aeth-color-secondary);
    }
`;
let AethTabs = class extends LitElement {
  constructor() {
    super(...arguments);
    this.activeIndex = 0;
  }
  get tabs() {
    return this._tabSlot.assignedElements({ flatten: true });
  }
  get panels() {
    return this._panelSlot.assignedElements({ flatten: true });
  }
  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("keydown", this._handleKeyDown);
    this.addEventListener("aeth-tab-click", this._handleTabClick);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener("keydown", this._handleKeyDown);
    this.removeEventListener("aeth-tab-click", this._handleTabClick);
  }
  firstUpdated() {
    this._updateTabs();
  }
  _handleTabClick(e) {
    const target = e.target;
    const newIndex = this.tabs.indexOf(target);
    if (newIndex !== -1) {
      this.activeIndex = newIndex;
      this._updateTabs();
      this.dispatchEvent(new CustomEvent("aeth-tab-change", { detail: { index: this.activeIndex }, bubbles: true, composed: true }));
    }
  }
  _handleKeyDown(e) {
    if (e.key === "ArrowRight") {
      this.activeIndex = (this.activeIndex + 1) % this.tabs.length;
    } else if (e.key === "ArrowLeft") {
      this.activeIndex = (this.activeIndex - 1 + this.tabs.length) % this.tabs.length;
    } else {
      return;
    }
    this._updateTabs();
    this.tabs[this.activeIndex].focus();
  }
  _updateTabs() {
    this.tabs.forEach((tab, index) => {
      tab.active = index === this.activeIndex;
    });
    this.panels.forEach((panel, index) => {
      panel.active = index === this.activeIndex;
    });
  }
  render() {
    return html`
      <div class="tab-list" role="tablist">
        <slot name="tab"></slot>
      </div>
      <slot name="panel"></slot>
    `;
  }
};
AethTabs.styles = tabsStyles;
__decorateClass$4([
  property({ type: Number, attribute: "active-index" })
], AethTabs.prototype, "activeIndex", 2);
__decorateClass$4([
  query("slot[name=tab]")
], AethTabs.prototype, "_tabSlot", 2);
__decorateClass$4([
  query("slot[name=panel]")
], AethTabs.prototype, "_panelSlot", 2);
AethTabs = __decorateClass$4([
  customElement("aeth-tabs")
], AethTabs);
var __defProp$3 = Object.defineProperty;
var __getOwnPropDesc$3 = Object.getOwnPropertyDescriptor;
var __decorateClass$3 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$3(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$3(target, key, result);
  return result;
};
const tabStyles = css`
    :host {
        display: inline-block;
    }
    button {
        background: none;
        border: none;
        padding: var(--aeth-space-4) var(--aeth-space-5);
        font-family: var(--aeth-font-family-heading);
        font-weight: var(--aeth-font-weight-bold);
        color: var(--aeth-color-text-muted);
        cursor: pointer;
        transition: all var(--aeth-transition-duration) var(--aeth-transition-timing);
        border-bottom: 2px solid transparent;
    }
    :host([active]) button {
        color: var(--aeth-color-text-base);
        border-bottom-color: var(--aeth-color-accent-primary);
        text-shadow: var(--aeth-shadow-glow-primary);
    }
    button:hover, button:focus {
        color: var(--aeth-color-text-base);
    }
    button:focus {
        outline: none;
        background-color: hsla(var(--aeth-color-accent-primary-hsl), 0.1);
    }
`;
let AethTab = class extends LitElement {
  constructor() {
    super(...arguments);
    this.active = false;
  }
  connectedCallback() {
    super.connectedCallback();
    this.setAttribute("role", "tab");
  }
  updated(changedProperties) {
    if (changedProperties.has("active")) {
      this.setAttribute("aria-selected", this.active.toString());
    }
  }
  render() {
    return html`
      <button @click=${this._handleClick}>
        <slot></slot>
      </button>
    `;
  }
  _handleClick() {
    this.dispatchEvent(new CustomEvent("aeth-tab-click", { bubbles: true, composed: true }));
  }
};
AethTab.styles = tabStyles;
__decorateClass$3([
  property({ type: Boolean, reflect: true })
], AethTab.prototype, "active", 2);
AethTab = __decorateClass$3([
  customElement("aeth-tab")
], AethTab);
var __defProp$2 = Object.defineProperty;
var __getOwnPropDesc$2 = Object.getOwnPropertyDescriptor;
var __decorateClass$2 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$2(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$2(target, key, result);
  return result;
};
const tabPanelStyles = css`
    :host {
        display: none;
        padding: var(--aeth-space-5) 0;
    }
    :host([active]) {
        display: block;
    }
`;
let AethTabPanel = class extends LitElement {
  constructor() {
    super(...arguments);
    this.active = false;
  }
  connectedCallback() {
    super.connectedCallback();
    this.setAttribute("role", "tabpanel");
  }
  render() {
    return html`<slot></slot>`;
  }
};
AethTabPanel.styles = tabPanelStyles;
__decorateClass$2([
  property({ type: Boolean, reflect: true })
], AethTabPanel.prototype, "active", 2);
AethTabPanel = __decorateClass$2([
  customElement("aeth-tab-panel")
], AethTabPanel);
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp$1(target, key, result);
  return result;
};
const holoCardStyles = css`
    :host {
        display: block;
        perspective: 1000px;
    }
    .card {
        background-color: hsla(var(--aeth-color-secondary-hsl), 0.8);
        backdrop-filter: blur(10px);
        border-radius: var(--aeth-border-radius-lg);
        padding: var(--aeth-space-5);
        box-shadow: var(--aeth-shadow-md);
        border: 1px solid hsla(var(--aeth-color-accent-primary-hsl), 0.5);
        transition: transform 0.5s ease-out, box-shadow 0.5s ease-out;
        overflow: hidden;
        position: relative;
        transform-style: preserve-3d;
    }
    .card__background {
        position: absolute;
        top: -10%; right: -10%; bottom: -10%; left: -10%;
        background-size: cover;
        background-position: center;
        transition: transform 0.5s ease-out;
        z-index: -1;
    }
    .card:hover {
        box-shadow: var(--aeth-shadow-glow-primary);
    }
`;
let AethHoloCard = class extends LitElement {
  constructor() {
    super(...arguments);
    this.imageSrc = "";
    this.tiltEffect = false;
    this._transform = "";
    this._bgTransform = "";
  }
  connectedCallback() {
    super.connectedCallback();
    if (this.tiltEffect) {
      this.addEventListener("mousemove", this._handleMouseMove);
      this.addEventListener("mouseleave", this._handleMouseLeave);
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.tiltEffect) {
      this.removeEventListener("mousemove", this._handleMouseMove);
      this.removeEventListener("mouseleave", this._handleMouseLeave);
    }
  }
  _handleMouseMove(e) {
    const { width, height, left, top } = this.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = (y / height - 0.5) * -30;
    const rotateY = (x / width - 0.5) * 30;
    this._transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    this._bgTransform = `translateX(${-x / width * 10}px) translateY(${-y / height * 10}px)`;
  }
  _handleMouseLeave() {
    this._transform = "";
    this._bgTransform = "";
  }
  render() {
    return html`
      <div class="card" style="transform: ${this._transform}">
        <div class="card__background" style="background-image: url(${this.imageSrc}); transform: ${this._bgTransform}"></div>
        <div classs="card__content">
            <slot name="title"></slot>
            <slot name="content"></slot>
            <slot name="actions"></slot>
        </div>
      </div>
    `;
  }
};
AethHoloCard.styles = holoCardStyles;
__decorateClass$1([
  property({ type: String, attribute: "image-src" })
], AethHoloCard.prototype, "imageSrc", 2);
__decorateClass$1([
  property({ type: Boolean, attribute: "tilt-effect" })
], AethHoloCard.prototype, "tiltEffect", 2);
__decorateClass$1([
  state()
], AethHoloCard.prototype, "_transform", 2);
__decorateClass$1([
  state()
], AethHoloCard.prototype, "_bgTransform", 2);
AethHoloCard = __decorateClass$1([
  customElement("aeth-holo-card")
], AethHoloCard);
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result)
    __defProp(target, key, result);
  return result;
};
const glitchTextStyles = css`
    :host {
        display: inline-block;
        position: relative;
    }

    .glitch-text {
        position: relative;
        display: inline-block;
    }

    .glitch-text::before,
    .glitch-text::after {
        content: attr(data-text);
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--aeth-color-primary);
        overflow: hidden;
        clip: rect(0, 900px, 0, 0);
    }

    .glitch-text::before {
        left: 2px;
        text-shadow: -1px 0 var(--aeth-color-accent-negative);
        animation: glitch-anim-1 2s infinite linear alternate-reverse;
    }

    .glitch-text::after {
        left: -2px;
        text-shadow: -1px 0 var(--aeth-color-accent-primary);
        animation: glitch-anim-2 2s infinite linear alternate-reverse;
    }

    @keyframes glitch-anim-1 {
        0% { clip: rect(42px, 9999px, 44px, 0); }
        5% { clip: rect(12px, 9999px, 60px, 0); }
        10% { clip: rect(40px, 9999px, 44px, 0); }
        15% { clip: rect(27px, 9999px, 50px, 0); }
        20% { clip: rect(18px, 9999px, 42px, 0); }
        25% { clip: rect(50px, 9999px, 20px, 0); }
        30% { clip: rect(25px, 9999px, 55px, 0); }
        35% { clip: rect(45px, 9999px, 25px, 0); }
        40% { clip: rect(18px, 9999px, 75px, 0); }
        45% { clip: rect(65px, 9999px, 10px, 0); }
        50% { clip: rect(35px, 9999px, 50px, 0); }
        55% { clip: rect(15px, 9999px, 60px, 0); }
        60% { clip: rect(40px, 9999px, 30px, 0); }
        65% { clip: rect(55px, 9999px, 20px, 0); }
        70% { clip: rect(10px, 9999px, 70px, 0); }
        75% { clip: rect(60px, 9999px, 25px, 0); }
        80% { clip: rect(20px, 9999px, 50px, 0); }
        85% { clip: rect(40px, 9999px, 35px, 0); }
        90% { clip: rect(50px, 9999px, 15px, 0); }
        95% { clip: rect(25px, 9999px, 65px, 0); }
        100% { clip: rect(45px, 9999px, 30px, 0); }
    }

    @keyframes glitch-anim-2 {
        0% { clip: rect(2px, 9999px, 98px, 0); }
        5% { clip: rect(78px, 9999px, 2px, 0); }
        10% { clip: rect(48px, 9999px, 100px, 0); }
        15% { clip: rect(28px, 9999px, 48px, 0); }
        20% { clip: rect(88px, 9999px, 12px, 0); }
        25% { clip: rect(18px, 9999px, 82px, 0); }
        30% { clip: rect(78px, 9999px, 22px, 0); }
        35% { clip: rect(38px, 9999px, 92px, 0); }
        40% { clip: rect(8px, 9999px, 72px, 0); }
        45% { clip: rect(68px, 9999px, 2px, 0); }
        50% { clip: rect(28px, 9999px, 62px, 0); }
        55% { clip: rect(8px, 9999px, 92px, 0); }
        60% { clip: rect(38px, 9999px, 82px, 0); }
        65% { clip: rect(78px, 9999px, 12px, 0); }
        70% { clip: rect(8px, 9999px, 92px, 0); }
        75% { clip: rect(58px, 9999px, 22px, 0); }
        80% { clip: rect(18px, 9999px, 72px, 0); }
        85% { clip: rect(68px, 9999px, 32px, 0); }
        90% { clip: rect(28px, 9999px, 82px, 0); }
        95% { clip: rect(78px, 9999px, 2px, 0); }
        100% { clip: rect(38px, 9999px, 92px, 0); }
    }

    :host([trigger=hover]:hover) .glitch-text::before,
    :host([trigger=hover]:hover) .glitch-text::after {
        animation-play-state: running;
    }

    :host .glitch-text::before,
    :host .glitch-text::after {
        animation-play-state: paused;
    }

    :host([trigger=load]) .glitch-text::before,
    :host([trigger=load]) .glitch-text::after {
        animation-play-state: running;
    }
`;
let AethGlitchText = class extends LitElement {
  constructor() {
    super(...arguments);
    this.trigger = "load";
    this.text = "";
  }
  render() {
    const finalText = this.text || "";
    return html`
      <span class="glitch-text" data-text=${finalText}>
        ${finalText}
        <slot></slot>
      </span>
    `;
  }
};
AethGlitchText.styles = glitchTextStyles;
__decorateClass([
  property({ type: String })
], AethGlitchText.prototype, "trigger", 2);
__decorateClass([
  property({ type: String })
], AethGlitchText.prototype, "text", 2);
AethGlitchText = __decorateClass([
  customElement("aeth-glitch-text")
], AethGlitchText);
export { AethButton, AethGlitchText, AethHoloCard, AethInput, AethModal, AethTab, AethTabPanel, AethTabs };
