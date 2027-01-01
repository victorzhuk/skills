# Accessibility Testing and Triage

## Automated testing

Use installed project tools or wrappers first. These examples assume the executables already exist; do not install globally just to run an audit.

```bash
# Lighthouse accessibility audit (headless)
timeout 2m lighthouse https://example.com --only-categories=accessibility --chrome-flags="--headless=new"

# axe-core (verify headless driver/mode before running, or prefer [[z-qa-browser]])
timeout 2m axe https://example.com
```

## Manual testing

- [ ] **Keyboard navigation:** Tab through entire page, use Enter/Space to activate
- [ ] **Screen reader:** Test with VoiceOver (Mac), NVDA (Windows), or TalkBack (Android)
- [ ] **Resize/reflow:** Text usable at 200%; content reflows at 400% zoom where applicable
- [ ] **High contrast:** Test with Windows High Contrast Mode
- [ ] **Reduced motion:** Test with `prefers-reduced-motion: reduce`
- [ ] **Focus order:** Logical and follows visual order

## Screen reader commands

| Action | VoiceOver (Mac) | NVDA (Windows) |
|--------|-----------------|----------------|
| Start/Stop | ⌘ + F5 | Ctrl + Alt + N |
| Next item | VO + → | ↓ |
| Previous item | VO + ← | ↑ |
| Activate | VO + Space | Enter |
| Headings list | VO + U, then arrows | H / Shift + H |
| Links list | VO + U | K / Shift + K |

## Triage by user impact

Identify the affected user, task, state and applicable criterion. Record whether another accessible path exists.
Set severity from the consequences and frequency of the barrier.

- A keyboard trap that prevents checkout blocks the task. Reproduce it and test escape and focus restoration.
- Check the accessible name of an icon button. A decorative icon inside an already named button needs no separate label.
- Check text contrast against the actual background and applicable threshold. Record the affected state and ratio.
- Check whether a user can bypass repeated navigation using the available mechanisms.

Use [[z-accessibility]] for conformance criteria and exceptions. Retest the complete journey after each fix.

## References

- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Deque axe Rules](https://dequeuniversity.com/rules/axe/)
- [[z-qa-browser]] for automated accessibility and visual checks
- [Web Vitals](https://web.dev/articles/vitals) for page-experience performance
