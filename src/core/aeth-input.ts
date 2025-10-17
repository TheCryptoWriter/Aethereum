
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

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

@customElement('aeth-input')
export class AethInput extends LitElement {
  static styles = inputStyles;

  @property({ type: String }) label = '';
  @property({ type: String }) value = '';
  @property({ type: String }) placeholder = '';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) invalid = false;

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

  _onInput(e: Event) {
    this.value = (e.target as HTMLInputElement).value;
    this.dispatchEvent(new CustomEvent('input', { detail: this.value, bubbles: true, composed: true }));
  }

  _onChange(e: Event) {
    this.value = (e.target as HTMLInputElement).value;
    this.dispatchEvent(new CustomEvent('change', { detail: this.value, bubbles: true, composed: true }));
  }
}
