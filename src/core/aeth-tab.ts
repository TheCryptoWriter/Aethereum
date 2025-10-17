
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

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

@customElement('aeth-tab')
export class AethTab extends LitElement {
  static styles = tabStyles;

  @property({ type: Boolean, reflect: true }) active = false;

  connectedCallback() {
      super.connectedCallback();
      this.setAttribute('role', 'tab');
  }

  updated(changedProperties: Map<string, unknown>) {
      if(changedProperties.has('active')) {
          this.setAttribute('aria-selected', this.active.toString());
      }
  }

  render() {
    return html`
      <button @click=${this._handleClick}>
        <slot></slot>
      </button>
    `;
  }

  private _handleClick() {
      this.dispatchEvent(new CustomEvent('aeth-tab-click', { bubbles: true, composed: true }));
  }
}
