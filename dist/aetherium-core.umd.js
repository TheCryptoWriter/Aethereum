(function(e,c){typeof exports=="object"&&typeof module!="undefined"?c(exports,require("lit"),require("lit/decorators.js")):typeof define=="function"&&define.amd?define(["exports","lit","lit/decorators.js"],c):(e=typeof globalThis!="undefined"?globalThis:e||self,c(e.AetheriumCore={},e.lit,e.decorators_js))})(this,function(e,c,s){"use strict";var x=Object.defineProperty,y=Object.getOwnPropertyDescriptor,d=(a,r,n,o)=>{for(var t=o>1?void 0:o?y(r,n):r,l=a.length-1,i;l>=0;l--)(i=a[l])&&(t=(o?i(r,n,t):i(t))||t);return o&&t&&x(r,n,t),t};const g=c.css`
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
`;e.AethButton=class extends c.LitElement{constructor(){super(...arguments),this.variant="primary",this.disabled=!1,this.glow=!1}render(){const a={btn:!0,"btn--secondary":this.variant==="secondary","btn--outline":this.variant==="outline"};return c.html`
      <button class="${Object.keys(a).filter(r=>a[r]).join(" ")}" ?disabled=${this.disabled}>
        <slot></slot>
      </button>
    `}},e.AethButton.styles=g,d([s.property({type:String})],e.AethButton.prototype,"variant",2),d([s.property({type:Boolean,reflect:!0})],e.AethButton.prototype,"disabled",2),d([s.property({type:Boolean,reflect:!0})],e.AethButton.prototype,"glow",2),e.AethButton=d([s.customElement("aeth-button")],e.AethButton);var _=Object.defineProperty,w=Object.getOwnPropertyDescriptor,p=(a,r,n,o)=>{for(var t=o>1?void 0:o?w(r,n):r,l=a.length-1,i;l>=0;l--)(i=a[l])&&(t=(o?i(r,n,t):i(t))||t);return o&&t&&_(r,n,t),t};const A=c.css`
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
`;e.AethInput=class extends c.LitElement{constructor(){super(...arguments),this.label="",this.value="",this.placeholder="",this.disabled=!1,this.invalid=!1}render(){return c.html`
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
    `}_onInput(a){this.value=a.target.value,this.dispatchEvent(new CustomEvent("input",{detail:this.value,bubbles:!0,composed:!0}))}_onChange(a){this.value=a.target.value,this.dispatchEvent(new CustomEvent("change",{detail:this.value,bubbles:!0,composed:!0}))}},e.AethInput.styles=A,p([s.property({type:String})],e.AethInput.prototype,"label",2),p([s.property({type:String})],e.AethInput.prototype,"value",2),p([s.property({type:String})],e.AethInput.prototype,"placeholder",2),p([s.property({type:Boolean,reflect:!0})],e.AethInput.prototype,"disabled",2),p([s.property({type:Boolean,reflect:!0})],e.AethInput.prototype,"invalid",2),e.AethInput=p([s.customElement("aeth-input")],e.AethInput);var E=Object.defineProperty,C=Object.getOwnPropertyDescriptor,u=(a,r,n,o)=>{for(var t=o>1?void 0:o?C(r,n):r,l=a.length-1,i;l>=0;l--)(i=a[l])&&(t=(o?i(r,n,t):i(t))||t);return o&&t&&E(r,n,t),t};const T=c.css`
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
`;e.AethModal=class extends c.LitElement{constructor(){super(...arguments),this.open=!1,this.heading="",this._previouslyFocusedElement=null}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._handleKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._handleKeyDown)}updated(a){var r;a.has("open")&&(this.open?(this._previouslyFocusedElement=document.activeElement,this.updateComplete.then(()=>this._dialog.focus())):(r=this._previouslyFocusedElement)==null||r.focus())}_handleKeyDown(a){a.key==="Escape"&&this.close(),a.key==="Tab"&&this._trapFocus(a)}_trapFocus(a){const r=this._dialog.querySelectorAll('a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'),n=r[0],o=r[r.length-1];a.shiftKey?document.activeElement===n&&(o.focus(),a.preventDefault()):document.activeElement===o&&(n.focus(),a.preventDefault())}close(){this.open=!1,this.dispatchEvent(new CustomEvent("aeth-close",{bubbles:!0,composed:!0}))}render(){return c.html`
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
    `}},e.AethModal.styles=T,u([s.property({type:Boolean,reflect:!0})],e.AethModal.prototype,"open",2),u([s.property({type:String})],e.AethModal.prototype,"heading",2),u([s.query('[role="dialog"]')],e.AethModal.prototype,"_dialog",2),e.AethModal=u([s.customElement("aeth-modal")],e.AethModal);var $=Object.defineProperty,P=Object.getOwnPropertyDescriptor,b=(a,r,n,o)=>{for(var t=o>1?void 0:o?P(r,n):r,l=a.length-1,i;l>=0;l--)(i=a[l])&&(t=(o?i(r,n,t):i(t))||t);return o&&t&&$(r,n,t),t};const O=c.css`
    :host {
        display: block;
    }
    .tab-list {
        display: flex;
        border-bottom: var(--aeth-border-width) solid var(--aeth-color-secondary);
    }
`;e.AethTabs=class extends c.LitElement{constructor(){super(...arguments),this.activeIndex=0}get tabs(){return this._tabSlot.assignedElements({flatten:!0})}get panels(){return this._panelSlot.assignedElements({flatten:!0})}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._handleKeyDown),this.addEventListener("aeth-tab-click",this._handleTabClick)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._handleKeyDown),this.removeEventListener("aeth-tab-click",this._handleTabClick)}firstUpdated(){this._updateTabs()}_handleTabClick(a){const r=a.target,n=this.tabs.indexOf(r);n!==-1&&(this.activeIndex=n,this._updateTabs(),this.dispatchEvent(new CustomEvent("aeth-tab-change",{detail:{index:this.activeIndex},bubbles:!0,composed:!0})))}_handleKeyDown(a){if(a.key==="ArrowRight")this.activeIndex=(this.activeIndex+1)%this.tabs.length;else if(a.key==="ArrowLeft")this.activeIndex=(this.activeIndex-1+this.tabs.length)%this.tabs.length;else return;this._updateTabs(),this.tabs[this.activeIndex].focus()}_updateTabs(){this.tabs.forEach((a,r)=>{a.active=r===this.activeIndex}),this.panels.forEach((a,r)=>{a.active=r===this.activeIndex})}render(){return c.html`
      <div class="tab-list" role="tablist">
        <slot name="tab"></slot>
      </div>
      <slot name="panel"></slot>
    `}},e.AethTabs.styles=O,b([s.property({type:Number,attribute:"active-index"})],e.AethTabs.prototype,"activeIndex",2),b([s.query("slot[name=tab]")],e.AethTabs.prototype,"_tabSlot",2),b([s.query("slot[name=panel]")],e.AethTabs.prototype,"_panelSlot",2),e.AethTabs=b([s.customElement("aeth-tabs")],e.AethTabs);var k=Object.defineProperty,S=Object.getOwnPropertyDescriptor,f=(a,r,n,o)=>{for(var t=o>1?void 0:o?S(r,n):r,l=a.length-1,i;l>=0;l--)(i=a[l])&&(t=(o?i(r,n,t):i(t))||t);return o&&t&&k(r,n,t),t};const D=c.css`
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
`;e.AethTab=class extends c.LitElement{constructor(){super(...arguments),this.active=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","tab")}updated(a){a.has("active")&&this.setAttribute("aria-selected",this.active.toString())}render(){return c.html`
      <button @click=${this._handleClick}>
        <slot></slot>
      </button>
    `}_handleClick(){this.dispatchEvent(new CustomEvent("aeth-tab-click",{bubbles:!0,composed:!0}))}},e.AethTab.styles=D,f([s.property({type:Boolean,reflect:!0})],e.AethTab.prototype,"active",2),e.AethTab=f([s.customElement("aeth-tab")],e.AethTab);var I=Object.defineProperty,L=Object.getOwnPropertyDescriptor,m=(a,r,n,o)=>{for(var t=o>1?void 0:o?L(r,n):r,l=a.length-1,i;l>=0;l--)(i=a[l])&&(t=(o?i(r,n,t):i(t))||t);return o&&t&&I(r,n,t),t};const M=c.css`
    :host {
        display: none;
        padding: var(--aeth-space-5) 0;
    }
    :host([active]) {
        display: block;
    }
`;e.AethTabPanel=class extends c.LitElement{constructor(){super(...arguments),this.active=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","tabpanel")}render(){return c.html`<slot></slot>`}},e.AethTabPanel.styles=M,m([s.property({type:Boolean,reflect:!0})],e.AethTabPanel.prototype,"active",2),e.AethTabPanel=m([s.customElement("aeth-tab-panel")],e.AethTabPanel);var B=Object.defineProperty,z=Object.getOwnPropertyDescriptor,h=(a,r,n,o)=>{for(var t=o>1?void 0:o?z(r,n):r,l=a.length-1,i;l>=0;l--)(i=a[l])&&(t=(o?i(r,n,t):i(t))||t);return o&&t&&B(r,n,t),t};const G=c.css`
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
`;e.AethHoloCard=class extends c.LitElement{constructor(){super(...arguments),this.imageSrc="",this.tiltEffect=!1,this._transform="",this._bgTransform=""}connectedCallback(){super.connectedCallback(),this.tiltEffect&&(this.addEventListener("mousemove",this._handleMouseMove),this.addEventListener("mouseleave",this._handleMouseLeave))}disconnectedCallback(){super.disconnectedCallback(),this.tiltEffect&&(this.removeEventListener("mousemove",this._handleMouseMove),this.removeEventListener("mouseleave",this._handleMouseLeave))}_handleMouseMove(a){const{width:r,height:n,left:o,top:t}=this.getBoundingClientRect(),l=a.clientX-o,i=a.clientY-t,F=(i/n-.5)*-30,X=(l/r-.5)*30;this._transform=`rotateX(${F}deg) rotateY(${X}deg) scale3d(1.05, 1.05, 1.05)`,this._bgTransform=`translateX(${-l/r*10}px) translateY(${-i/n*10}px)`}_handleMouseLeave(){this._transform="",this._bgTransform=""}render(){return c.html`
      <div class="card" style="transform: ${this._transform}">
        <div class="card__background" style="background-image: url(${this.imageSrc}); transform: ${this._bgTransform}"></div>
        <div classs="card__content">
            <slot name="title"></slot>
            <slot name="content"></slot>
            <slot name="actions"></slot>
        </div>
      </div>
    `}},e.AethHoloCard.styles=G,h([s.property({type:String,attribute:"image-src"})],e.AethHoloCard.prototype,"imageSrc",2),h([s.property({type:Boolean,attribute:"tilt-effect"})],e.AethHoloCard.prototype,"tiltEffect",2),h([s.state()],e.AethHoloCard.prototype,"_transform",2),h([s.state()],e.AethHoloCard.prototype,"_bgTransform",2),e.AethHoloCard=h([s.customElement("aeth-holo-card")],e.AethHoloCard);var H=Object.defineProperty,K=Object.getOwnPropertyDescriptor,v=(a,r,n,o)=>{for(var t=o>1?void 0:o?K(r,n):r,l=a.length-1,i;l>=0;l--)(i=a[l])&&(t=(o?i(r,n,t):i(t))||t);return o&&t&&H(r,n,t),t};const q=c.css`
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
`;e.AethGlitchText=class extends c.LitElement{constructor(){super(...arguments),this.trigger="load",this.text=""}render(){const a=this.text||"";return c.html`
      <span class="glitch-text" data-text=${a}>
        ${a}
        <slot></slot>
      </span>
    `}},e.AethGlitchText.styles=q,v([s.property({type:String})],e.AethGlitchText.prototype,"trigger",2),v([s.property({type:String})],e.AethGlitchText.prototype,"text",2),e.AethGlitchText=v([s.customElement("aeth-glitch-text")],e.AethGlitchText),Object.defineProperties(e,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}})});
