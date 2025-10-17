
# Aetherium CSS

**Version:** 1.0.0

Aetherium CSS is a modern, futuristic CSS framework engineered for performance, accessibility, and an unparalleled developer experience. It provides a hybrid architecture that blends the rapid development of pre-built components with the granular control of a utility-first system.

## Philosophy

Aetherium is built on a foundation of modern CSS features, including Custom Properties for theming, `clamp()` for fluid typography, and Container Queries for true component-level responsiveness. Its core philosophy is to treat developer experience and user experience as a single, symbiotic entity, ensuring that the resulting web applications are not only visually striking but also fast, inclusive, and maintainable at scale.

## Getting Started

To use Aetherium in your project, include the compiled stylesheet in the `<head>` of your HTML document:

```html
<link rel="stylesheet" href="path/to/aetherium.css">
```

It is highly recommended to use a post-processing tool like [PurgeCSS](https://purgecss.com/) to remove unused styles from the final production stylesheet, which can dramatically reduce file size.

## Core Concepts

### Theming with CSS Custom Properties

Aetherium is themed entirely through CSS Custom Properties. You can easily override them to create your own unique look and feel.

```css
:root {
  --aeth-color-accent-primary-hsl: 280, 100%, 65%; /* Change to a new color */
  --aeth-font-family-base: 'Your Font', sans-serif;
}
```

### Fluid Typography

Typography scales smoothly with the viewport thanks to the `clamp()` function.

### Modern CSS Features

Aetherium is built with modern CSS in mind, leveraging features like:

*   **Container Queries (`@container`):** Components can respond to their container's size, making them truly modular.
*   **`:has()` Selector:** Apply styles conditionally based on an element's descendants, for cleaner and more declarative styling.

## Components

Aetherium includes a set of pre-built, accessible components to get you started.

### Button (`.btn`)

```html
<button class="btn">Primary Button</button>
<button class="btn btn--secondary">Secondary Button</button>
<button class="btn btn--outline">Outline Button</button>
```

### Card (`.card`)

The card component uses container queries to adapt its layout.

```html
<div class="card-container">
  <div class="card">
    <img class="card__media" src="..." alt="...">
    <div class="card__content">
        <h3 class="card__header">Card Title</h3>
        <p class="card__body">Card content...</p>
    </div>
  </div>
</div>
```

### Form Inputs

```html
<div class="form__group">
  <label for="name" class="form__label">Name</label>
  <input type="text" id="name" class="form__input">
</div>

<!-- Invalid state -->
<div class="form__group">
  <label for="email" class="form__label">Email</label>
  <input type="email" id="email" class="form__input" aria-invalid="true">
  <p class="form__error-text">Please enter a valid email.</p>
</div>
```

### Modal (`.modal`)

**Note:** The modal component requires JavaScript to function.

```html
<div class="modal" id="my-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-hidden="true">
  <div class="modal__dialog">
    <div class="modal__header">
      <h2 id="modal-title" class="modal__title">Modal Title</h2>
      <button class="modal__close" aria-label="Close modal">&times;</button>
    </div>
    <div class="modal__body">
      <p>This is the modal content.</p>
    </div>
  </div>
</div>
```

### Navigation (`.nav`)

```html
<nav class="nav">
  <ul class="nav__list">
    <li class="nav__item"><a href="#" class="nav__link" aria-current="page">Home</a></li>
    <li class="nav__item"><a href="#" class="nav__link">About</a></li>
    <li class="nav__item"><a href="#" class="nav__link">Contact</a></li>
  </ul>
</nav>
```

## Utility Classes

Aetherium includes a comprehensive set of utility classes for spacing, colors, flexbox, and more.

*   **Spacing:** `.m-1`, `.p-2`, `.mt-4`, etc.
*   **Colors:** `.text-primary`, `.bg-accent-secondary`, etc.
*   **Flexbox:** `.flex`, `.justify-center`, `.items-start`, etc.

## Accessibility

Aetherium is designed with accessibility as a first-class citizen. Components are built with WCAG 2.2 AA criteria in mind. Developers should follow the provided guidelines to ensure a fully compliant and inclusive product.

## Future Roadmap

*   **Web Components:** An official library of framework-agnostic Aetherium Web Components.
*   **Theme Studio:** A visual tool for customizing the framework's theme.
*   **New Components:** Expansion of the component library with new and innovative UI patterns.
