
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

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

@customElement('aeth-glitch-text')
export class AethGlitchText extends LitElement {
  static styles = glitchTextStyles;

  @property({ type: String }) trigger: 'hover' | 'load' = 'load';
  @property({ type: String }) text = '';

  render() {
    const finalText = this.text || '';
    return html`
      <span class="glitch-text" data-text=${finalText}>
        ${finalText}
        <slot></slot>
      </span>
    `;
  }
}
