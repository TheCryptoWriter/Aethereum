
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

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

@customElement('aeth-button')
export class AethButton extends LitElement {
  static styles = buttonStyles;

  @property({ type: String }) variant = 'primary';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) glow = false;

  render() {
    const classes = {
        btn: true,
        'btn--secondary': this.variant === 'secondary',
        'btn--outline': this.variant === 'outline',
    };

    return html`
      <button class="${Object.keys(classes).filter(k => classes[k]).join(' ')}" ?disabled=${this.disabled}>
        <slot></slot>
      </button>
    `;
  }
}
