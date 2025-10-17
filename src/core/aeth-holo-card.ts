
import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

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

@customElement('aeth-holo-card')
export class AethHoloCard extends LitElement {
  static styles = holoCardStyles;

  @property({ type: String, attribute: 'image-src' }) imageSrc = '';
  @property({ type: Boolean, attribute: 'tilt-effect' }) tiltEffect = false;

  @state() private _transform = '';
  @state() private _bgTransform = '';

  connectedCallback() {
      super.connectedCallback();
      if(this.tiltEffect) {
        this.addEventListener('mousemove', this._handleMouseMove);
        this.addEventListener('mouseleave', this._handleMouseLeave);
      }
  }

  disconnectedCallback() {
      super.disconnectedCallback();
      if(this.tiltEffect) {
        this.removeEventListener('mousemove', this._handleMouseMove);
        this.removeEventListener('mouseleave', this._handleMouseLeave);
      }
  }

  private _handleMouseMove(e: MouseEvent) {
    const { width, height, left, top } = this.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = (y / height - 0.5) * -30; // Max rotation 15deg
    const rotateY = (x / width - 0.5) * 30; // Max rotation 15deg

    this._transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    this._bgTransform = `translateX(${-x / width * 10}px) translateY(${-y / height * 10}px)`;
  }

  private _handleMouseLeave() {
    this._transform = '';
    this._bgTransform = '';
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
}
