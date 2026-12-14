# Annotated Accessibility Code Snippets

## Semantic HTML and Keyboard Navigation

```html
<a href="#main-content" class="skip-link">
    Skip to Main Content
</a>

<main id="main-content" tabindex="-1">
```

The skip link allows keyboard users to bypass the header and navigation. The tabindex attribute allows the main content to receive programmatic focus.

## Expandable Content

```html
<button
    id="requirements-toggle"
    class="requirements-toggle"
    type="button"
    aria-expanded="false"
    aria-controls="renewal-requirements">
    View Renewal Requirements
</button>
```

The aria-expanded attribute communicates whether the requirements are expanded or collapsed. The aria-controls attribute identifies the content associated with the button.

## Dynamic Status Announcements

```html
<div
    id="status-message"
    class="sr-only"
    role="status"
    aria-live="polite"
    aria-atomic="true">
</div>
```

The live region allows screen readers to announce dynamic status updates without requiring users to move their keyboard focus.

## Keyboard Focus Indicators

```css
:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 4px;
}
```

The visible focus outline allows keyboard users to identify which interactive element currently has focus.

## Interactive Target Sizing

```css
:root {
    --target-size: 48px;
    --spacing: 16px;
}
```

These CSS variables establish consistent target sizing and spacing throughout the prototype to reduce accidental selections and improve usability.

## Programmatic Focus Management

```javascript
const heading = document.getElementById(
    `step-${stepNumber}-heading`
);

if (heading) {
    heading.focus({ preventScroll: true });
}
```

When users navigate between renewal screens, keyboard focus moves to the new heading. This helps keyboard and screen reader users understand that the current screen has changed.
