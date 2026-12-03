# Content divider

A decorative 1px line centered in a 16px cross-axis area. It separates content or controls without adding an announced landmark or an interactive element.

- `orientation`: `Horizontal` (default) or `Vertical`. Unsupported values fall back to `Horizontal`.
- `htmlAttributes`: optional native and data attributes. Custom classes are appended. The component owns `aria-hidden` and excludes `role`, `aria-orientation`, and `tabindex` so the divider remains decorative and outside keyboard navigation.

Horizontal dividers span 100% of their parent container's content width. Vertical dividers fill their parent container's available content height. Size the parent to control the divider's length; the divider keeps its 16px cross-axis area.

For a parent with an explicit height, the vertical divider fills that height. For a parent whose height comes from surrounding content, place the vertical divider directly in a flex row or grid row so it can stretch to the row's height.

```html
<div style="display: flex; align-items: center; gap: var(--mds-space-md);">
  <div>First content group</div>
  <hr
    class="mds-content-divider mds-content-divider--orientation-vertical"
    aria-hidden="true"
  >
  <div>Second content group</div>
</div>
```

`--mds-content-divider-color` defaults to `--mds-border-brand-neutral-low`; `--mds-content-divider-thickness` defaults to `1px`. Preserve the design's line treatment unless the application requires an intentional variation.

Both orientations render an `<hr aria-hidden="true">`. Use headings and semantic grouping to communicate structure; this visual divider does not supply an accessible content hierarchy. No JavaScript is required.
