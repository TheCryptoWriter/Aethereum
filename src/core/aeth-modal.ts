
import { LitElement, html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';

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

@customElement('aeth-modal')
export class AethModal extends LitElement {
  static styles = modalStyles;

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String }) heading = '';

  @query('[role="dialog"]') private _dialog!: HTMLElement;
  private _previouslyFocusedElement: HTMLElement | null = null;

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('keydown', this._handleKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('keydown', this._handleKeyDown);
  }

  updated(changedProperties: Map<string, unknown>) {
    if (changedProperties.has('open')) {
      if (this.open) {
        this._previouslyFocusedElement = document.activeElement as HTMLElement;
        this.updateComplete.then(() => this._dialog.focus());
      } else {
        this._previouslyFocusedElement?.focus();
      }
    }
  }

  private _handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      this.close();
    }
    if (e.key === 'Tab') {
        this._trapFocus(e);
    }
  }

  private _trapFocus(e: KeyboardEvent) {
    const focusableElements = this._dialog.querySelectorAll(
      'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    ) as NodeListOf<HTMLElement>;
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
    this.dispatchEvent(new CustomEvent('aeth-close', { bubbles: true, composed: true }));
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
}
