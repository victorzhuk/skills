# Pre-Delivery Review Checklist

Select the checks relevant to the changed components, supported platforms and project requirements.
Record observed user impact separately from optional styling suggestions.

## Typography (6 items)

### 1. Text Remains Legible
- **Check**: Body and small text stay readable on supported platforms.
- **How**: Compare rendering at default and increased text sizes with the project's font stack.
- **Failing looks like**: Text appears heavy/blurry on macOS, especially at small sizes

### 2. Headings Use text-wrap: balance
- **Check**: All `<h1>`–`<h4>` elements have `text-wrap: balance`
- **How**: Resize viewport to trigger wrapping — headings should break evenly
- **Failing looks like**: One long line followed by a single orphan word

### 3. Body Text Uses text-wrap: pretty
- **Check**: Paragraphs and body text use `text-wrap: pretty`
- **How**: Check for orphaned words at the end of paragraphs
- **Failing looks like**: A single short word sitting alone on the last line

### 4. Dynamic Numbers Use tabular-nums
- **Check**: Counters, prices, timers, and data columns have `font-variant-numeric: tabular-nums`
- **How**: Watch numbers update — layout should not shift
- **Failing looks like**: Content jumps horizontally as digits change width

### 5. Line Length Controlled
- **Check**: Keep long passages readable. Try `65ch` as a starting point.
- **How**: Measure character count on a full-width line
- **Failing looks like**: Text stretching edge-to-edge on wide monitors, hard to read

### 6. Type Scale Consistency
- **Check**: All text sizes come from the defined type scale (no arbitrary sizes)
- **How**: Inspect font sizes — they should match scale values (12/14/16/18/24/32/48)
- **Failing looks like**: Random sizes like 15px, 19px, 22px that aren't in the scale

## Color & Theme (5 items)

### 7. Semantic Color Tokens Only
- **Check**: No hardcoded hex/rgb values in component code
- **How**: Search for `#[0-9a-f]` or `rgb(` in component files
- **Failing looks like**: `background: #3b82f6` instead of `bg-primary` or `var(--primary)`

### 8. WCAG AA Contrast Met
- **Check**: Normal text ≥ 4.5:1, large text ≥ 3:1. Check required control indicators and meaningful graphics at 3:1 against adjacent colors.
- **How**: Run axe-core or Chrome DevTools contrast checker
- **Failing looks like**: Light gray text on white background, low-contrast placeholders

### 9. Dark Mode Contrast Verified
- **Check**: Contrast ratios pass in dark mode separately
- **How**: Toggle dark mode, re-run contrast checks
- **Failing looks like**: Passing in light mode but failing in dark (common with desaturated variants)

### 10. Color Not Sole Information Channel
- **Check**: Error, success, warning states use icon + text alongside color
- **How**: View the page in grayscale (browser DevTools → Rendering → Emulate vision deficiency)
- **Failing looks like**: Red border on error field with no icon or text explanation

### 11. Dark Mode Visual Review
- **Check**: All surfaces, borders, shadows, and text are legible in dark mode
- **How**: Toggle dark mode and visually scan every component
- **Failing looks like**: Invisible borders, washed-out shadows, or text-on-background collision

## Layout & Spatial (5 items)

### 12. Concentric Border Radius
- **Check**: Outer radius = inner radius + padding on all nested rounded elements
- **How**: Inspect nested cards, buttons-in-containers, input groups
- **Failing looks like**: Inner and outer corners don't follow the same curvature — looks "off"

| Before | After | Why |
|--------|-------|-----|
| Parent `rounded-lg` (12px), child `rounded-lg` (12px), padding 8px | Parent `rounded-xl` (16px), child `rounded-md` (8px), padding 8px | 8 + 8 = 16 — radii now concentric |

### 13. Spacing Follows Scale
- **Check**: Spacing follows the project's design-system scale (conditional — apply only when the project defines one)
- **How**: Inspect spacing values against the project scale; ad-hoc values fail review only when the project adopts a scale
- **Failing looks like**: Values off the project's declared scale, making the layout feel uneven

### 14. Hit Areas Meet Minimum
- **Check**: Check WCAG 2.2 AA target size (24 CSS px or a defined exception); prefer 44px for touch when practical
- **How**: Use browser DevTools to measure element + padding dimensions
- **Failing looks like**: Tiny icon buttons, close buttons, or links that are hard to tap on mobile

### 15. Shadows Over Borders
- **Check**: Depth uses the project's convention — layered box-shadows instead of solid borders between sections (conditional on the design system)
- **How**: Look for `border: 1px solid` between content sections
- **Failing looks like**: Hard dividing lines where the project's design system calls for layered depth

### 16. Optical Alignment Verified
- **Check**: Icons in buttons, play triangles, and asymmetric elements are optically centered
- **How**: Squint at the element — does it look centered to the eye?
- **Failing looks like**: A play triangle that's geometrically centered but looks shifted left

## Motion & Interaction (7 items)

### 17. Animation Frequency Appropriate
- **Check**: High-frequency actions (keyboard shortcuts, command palette) have NO animation
- **How**: Review the frequency table — occasional actions get standard animation, frequent actions get none
- **Failing looks like**: A command palette with a 300ms open animation that feels sluggish after the 50th use

### 18. No `transition: all`
- **Check**: Every transition specifies exact properties
- **How**: Search for `transition: all` or `transition-property: all`
- **Failing looks like**: Unintended properties animating (color, padding, border) causing jank

### 19. Custom Easing Curves Used
- **Check**: UI animations use the project's easing tokens, not built-in `ease`, `ease-in`, `ease-out` (conditional on the design system)
- **How**: Inspect transition/animation easing values
- **Failing looks like**: Animations bypassing the project's easing tokens and feeling generic

### 20. Staggered Entrances
- **Check**: Multi-element entrances use a stagger when the project's motion spec calls for a cascade (conditional on the requested interaction)
- **How**: Watch page load or section reveal — a spec'd stagger (e.g. 30-80ms) should cascade, not appear all at once
- **Failing looks like**: A spec'd cascade appearing as one block, or an unrequested stagger added without a spec

### 21. Press Feedback on Buttons
- **Check**: Pressable elements give feedback on `:active` — `scale(0.96-0.97)` or the project's press treatment (conditional on the requested interaction)
- **How**: Click and hold buttons — they should respond per the project's interaction spec
- **Failing looks like**: Clicking a button with zero visual feedback when the interaction spec requires one

### 22. prefers-reduced-motion Respected
- **Check**: Animations reduce/simplify when the user has reduced motion enabled
- **How**: Enable reduced motion in OS settings, reload, check all animations
- **Failing looks like**: Full animations playing for users who opted out

### 23. Hover States Gated
- **Check**: Hover animations are behind `@media (hover: hover) and (pointer: fine)`
- **How**: Test on touch device or emulate touch in DevTools
- **Failing looks like**: Hover states triggering on tap on mobile, causing sticky hover effects

## Accessibility (7 items)

### 24. Keyboard Navigation Complete
- **Check**: Every interactive element is reachable and operable with keyboard only
- **How**: Unplug mouse, Tab through entire page, operate every control
- **Failing looks like**: Unreachable buttons, inoperable dropdowns, trapped focus

### 25. Focus Rings Visible
- **Check**: Every focusable element has a visible focus indicator
- **How**: Tab through the page and verify each element shows focus
- **Failing looks like**: `outline: none` with no replacement, invisible focus state

### 26. Semantic HTML Used
- **Check**: `<button>` for actions, `<a>` for links, `<nav>` for navigation, proper heading hierarchy
- **How**: Inspect the DOM — look for `<div onclick>` or `<span>` where buttons should be
- **Failing looks like**: Divs with click handlers instead of buttons, missing landmarks

### 27. Accessible Names on Icon Buttons
- **Check**: Each icon button names its action through visually hidden text, `aria-labelledby` or `aria-label`.
- **How**: Inspect the button's computed accessible name and check that decorative icons add no duplicate text.
- **Failing looks like**: Screen reader announcing "button" with no context

### 28. Form Errors Accessible
- **Check**: Error messages use `aria-live` or `role="alert"`, linked via `aria-describedby`
- **How**: Submit an invalid form, check screen reader announces errors
- **Failing looks like**: Visual error message that screen reader users never hear

### 29. Images Have Alt Text
- **Check**: Meaningful images have descriptive `alt`, decorative images have `alt=""`
- **How**: Search for `<img>` without `alt` attribute
- **Failing looks like**: Screen reader announcing file names or nothing for important images

### 30. Skip Link Present
- **Check**: First focusable element is "Skip to main content" link
- **How**: Tab once on page load — skip link should appear
- **Failing looks like**: Keyboard users forced to Tab through entire header/nav on every page

## Quick Pass/Fail Summary

Use this table to record results:

| # | Item | Pass | Notes |
|---|------|------|-------|
| 1 | Text legibility | | |
| 2 | text-wrap: balance | | |
| 3 | text-wrap: pretty | | |
| 4 | tabular-nums | | |
| 5 | Line length | | |
| 6 | Type scale | | |
| 7 | Semantic tokens | | |
| 8 | WCAG contrast | | |
| 9 | Dark mode contrast | | |
| 10 | Color not sole channel | | |
| 11 | Dark mode visual | | |
| 12 | Concentric radius | | |
| 13 | Spacing scale | | |
| 14 | Hit areas | | |
| 15 | Shadows over borders | | |
| 16 | Optical alignment | | |
| 17 | Animation frequency | | |
| 18 | No transition: all | | |
| 19 | Custom easing | | |
| 20 | Staggered enter | | |
| 21 | Press feedback | | |
| 22 | Reduced motion | | |
| 23 | Hover gated | | |
| 24 | Keyboard nav | | |
| 25 | Focus rings | | |
| 26 | Semantic HTML | | |
| 27 | Accessible names | | |
| 28 | Form errors | | |
| 29 | Alt text | | |
| 30 | Skip link | | |
