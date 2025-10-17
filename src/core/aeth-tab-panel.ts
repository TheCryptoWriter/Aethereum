
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const tabPanelStyles = css`
    :host {
        display: none;
        padding: var(--aeth-space-5) 0;
    }
    :host([active]) {
        display: block;
    }
`;

@customElement('aeth-tab-panel')
export class AethTabPanel extends LitElement {
  static styles = tabPanelStyles;

  @property({ type: Boolean, reflect: true }) active = false;

  connectedCallback() {
      super.connectedCallback();
      this.setAttribute('role', 'tabpanel');
  }

  render() {
    return html`<slot></slot>`;
  }
}
