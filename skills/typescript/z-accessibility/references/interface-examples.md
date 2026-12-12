# Accessible interface examples

Use the examples for the control under review. Each code block illustrates a separate case unless adjacent blocks use the same IDs.

## Perceivable

### Text alternatives (1.1)

The first image lacks a text alternative.

```html
<img src="chart.png">
```

Describe the chart's main result. Use empty alt text for a decorative border.
For a complex graphic, link the image to a visible description of the data.

```html
<img src="chart.png" alt="Bar chart showing 40% increase in Q3 sales">
<img src="decorative-border.png" alt="">

<figure>
  <img src="chart.png" alt="Quarterly sales"
       aria-describedby="infographic-desc">
  <figcaption id="infographic-desc">
    Sales increased by 40% in the third quarter.
  </figcaption>
</figure>
```

An icon alone can leave a button unnamed. Give the button an accessible name with
`aria-label` or visually hidden text. Hide the decorative icon from assistive technology.

```html
<button type="button" aria-label="Open menu">
  <span aria-hidden="true">☰</span>
</button>

<button type="button">
  <span aria-hidden="true">☰</span>
  <span class="visually-hidden">Open menu</span>
</button>
```

**Visually hidden class:**
```css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

### Text contrast (1.4.3, 1.4.6)

| Text Size | AA minimum | AAA enhanced |
|-----------|------------|--------------|
| Normal text (< 24 CSS px regular / < 18.67 CSS px bold) | 4.5:1 | 7:1 |
| Large text (≥ 18pt regular / ≥ 14pt bold) | 3:1 | 4.5:1 |

```css
/* Incorrect: Low contrast (2.85:1) */
.low-contrast {
  color: #999;
  background: #fff;
}

/* ✅ Sufficient contrast (12.63:1) */
.high-contrast {
  color: #333;
  background: #fff;
}

/* ✅ Focus states need contrast too */
:focus-visible {
  outline: 2px solid #005fcc;
  outline-offset: 2px;
}
```

A red border alone cannot tell everyone what failed. Label the field and associate it with the error text.

```html
<div class="field-error">
  <label for="contact-email">Email</label>
  <input id="contact-email" type="email" aria-invalid="true" aria-describedby="email-error">
  <span id="email-error" class="error-message">
    Please enter a valid email address
  </span>
</div>
```

### Media alternatives (1.2)

Provide captions and a described version for video. Include a transcript for audio.

```html
<video controls>
  <source src="video.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English" default>

</video>

<a href="video-described.mp4">Watch the version with audio description</a>

<audio controls>
  <source src="podcast.mp3" type="audio/mp3">
</audio>
<details>
  <summary>Transcript</summary>
  <p>Full transcript text...</p>
</details>
```

## Operable

### Keyboard accessible (2.1)

Use native controls first. A native button handles Enter and Space. A second key handler can trigger the action twice.

```html
<button type="button" id="action">Run action</button>
```

Attach one click handler to the button. For custom widgets, implement the matching WAI-ARIA Authoring Practices keyboard pattern.

For modal dialogs, prefer native `dialog.showModal()` or the project's maintained primitive. Verify initial focus, background isolation, Escape behavior, focus restoration, and the case with no focusable child. A Tab handler alone is not a complete dialog implementation.

### Focus visible (2.4.7)

```css
/* Incorrect: Never remove focus outlines */
*:focus { outline: none; }

/* Preserve the default indicator and enhance visible focus */

:focus-visible {
  outline: 2px solid #005fcc;
  outline-offset: 2px;
}

/* ✅ Or custom focus styles */
button:focus-visible {
  outline: 3px solid #005fcc;
}
```

### Skip links (2.4.1)

```html
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <header><nav><a href="/">Home</a></nav></header>
  <main id="main-content" tabindex="-1">
    <h1>Products</h1>
  </main>
</body>
```

```css
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #000;
  color: #fff;
  padding: 8px 16px;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
```

### Timing (2.2)

```javascript
// Allow users to extend time limits
function showSessionWarning() {
  const modal = createModal({
    title: 'Session Expiring',
    content: 'Your session will expire in 2 minutes.',
    actions: [
      { label: 'Extend session', action: extendSession },
      { label: 'Log out', action: logout }
    ],
    timeout: 120000 // 2 minutes to respond
  });
}
```

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  .slide-panel { transition: none; }
  html { scroll-behavior: auto; }
}
```

## Understandable

### Page language (3.1.1)

Identify the page language on the root element and mark language changes within the page.

```html
<html lang="en">
<p>The French word for hello is <span lang="fr">bonjour</span>.</p>
```

### Consistent navigation (3.2.3)

Keep repeated navigation links in a consistent order across pages.

```html
<nav aria-label="Main">
  <ul>
    <li><a href="/" aria-current="page">Home</a></li>
    <li><a href="/products">Products</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>
```

### Form labels (3.3.2)

A placeholder disappears during input. Use a visible label with a matching `for` and `id`, or wrap the input in the label.

```html
<label for="email">Email address</label>
<input type="email" id="email" name="email"
       autocomplete="email" required>

<label>
  Email address
  <input type="email" name="email" autocomplete="email" required>
</label>
```

Connect visible help text to its field with `aria-describedby`.

```html
<label for="display-name">Display name</label>
<input id="display-name" name="displayName" maxlength="40"
       aria-describedby="display-name-help">
<p id="display-name-help">Use up to 40 characters.</p>
```

### Error handling (3.3.1, 3.3.3)

After validation, mark the invalid field and associate the corrective message with it.

```html
<form id="contact-form" novalidate>
  <label for="email">Email</label>
  <input type="email" id="email" name="email" required
         aria-invalid="true" aria-describedby="email-error">
  <p id="email-error">Enter a valid email address, such as name@example.com.</p>
  <button type="submit">Send</button>
</form>
```

```javascript
// Run after validation updates aria-invalid and the field descriptions.
function focusFirstInvalidField(form) {
  form.querySelector('[aria-invalid="true"]')?.focus();
}
```

## Robust

### Valid HTML

WCAG 2.2 removed 4.1.1 Parsing. Validate markup because broken structure can still violate other criteria. Do not report 4.1.1 as a 2.2 failure.

Check for duplicate IDs and nested interactive controls. Both occur in this invalid example.

```html
<div id="content">...</div>
<div id="content">...</div>
<a href="/"><button>Home</button></a>
```

Give each region its own ID and use one link for navigation.

```html
<div id="main-content">...</div>
<div id="sidebar-content">...</div>
<a href="/" class="button-link">Home</a>
```

### ARIA usage (4.1.2)

Native buttons and checkboxes supply keyboard behavior that a role alone cannot provide.

```html
<button type="button">Save</button>
<label><input type="checkbox"> Option</label>
```

The markup below shows the selected tab. Add arrow-key navigation and roving tabindex. Update selection and panel visibility together.
```html
<div role="tablist" aria-label="Product information">
  <button role="tab" id="tab-1" aria-selected="true"
          aria-controls="panel-1">Description</button>
  <button role="tab" id="tab-2" aria-selected="false"
          aria-controls="panel-2" tabindex="-1">Reviews</button>
</div>
<div role="tabpanel" id="panel-1" aria-labelledby="tab-1">
  Product description
</div>
<div role="tabpanel" id="panel-2" aria-labelledby="tab-2" hidden>
  Product reviews
</div>
```

### Live regions (4.1.3)

Create the empty regions before sending updates. Use `status` for routine messages and reserve `alert` for urgent interruptions.

```html
<div id="polite-announcer" role="status"></div>
<div id="assertive-announcer" role="alert"></div>
```

```javascript
// Announce dynamic content changes
function showNotification(message, type = 'polite') {
  const container = document.getElementById(`${type}-announcer`);
  container.textContent = message;
}
```

---
