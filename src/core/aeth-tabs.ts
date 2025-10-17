
import { LitElement, html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { AethTab } from './aeth-tab';
import { AethTabPanel } from './aeth-tab-panel';

const tabsStyles = css`
    :host {
        display: block;
    }
    .tab-list {
        display: flex;
        border-bottom: var(--aeth-border-width) solid var(--aeth-color-secondary);
    }
`;

@customElement('aeth-tabs')
export class AethTabs extends LitElement {
  static styles = tabsStyles;

  @property({ type: Number, attribute: 'active-index' }) activeIndex = 0;

  @query('slot[name=tab]') private _tabSlot!: HTMLSlotElement;
  @query('slot[name=panel]') private _panelSlot!: HTMLSlotElement;

  get tabs() {
    return this._tabSlot.assignedElements({ flatten: true }) as AethTab[];
  }

  get panels() {
    return this._panelSlot.assignedElements({ flatten: true }) as AethTabPanel[];
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('keydown', this._handleKeyDown);
    this.addEventListener('aeth-tab-click', this._handleTabClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('keydown', this._handleKeyDown);
    this.removeEventListener('aeth-tab-click', this._handleTabClick);
  }

  protected firstUpdated() {
      this._updateTabs();
  }

  private _handleTabClick(e: Event) {
      const target = e.target as AethTab;
      const newIndex = this.tabs.indexOf(target);
      if(newIndex !== -1) {
          this.activeIndex = newIndex;
          this._updateTabs();
          this.dispatchEvent(new CustomEvent('aeth-tab-change', { detail: { index: this.activeIndex }, bubbles: true, composed: true }));
      }
  }

  private _handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') {
      this.activeIndex = (this.activeIndex + 1) % this.tabs.length;
    } else if (e.key === 'ArrowLeft') {
      this.activeIndex = (this.activeIndex - 1 + this.tabs.length) % this.tabs.length;
    } else { 
        return;
    }
    this._updateTabs();
    this.tabs[this.activeIndex].focus();
  }

  private _updateTabs() {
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
}
