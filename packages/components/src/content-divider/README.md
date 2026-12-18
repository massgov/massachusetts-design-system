# Content divider

A decorative 1px line centered in a 16px cross-axis area. It separates content or controls without adding an announced landmark or an interactive element.

- `orientation`: `Horizontal` (default) or `Vertical`. Unsupported values fall back to `Horizontal`.
- `htmlAttributes`: optional native and data attributes. Custom classes are appended. The component owns `aria-hidden` and excludes `role`, `aria-orientation`, and `tabindex` so the divider remains decorative and outside keyboard navigation.

Horizontal dividers fill their container's available width. Vertical dividers default to 196px in height, matching the Figma component. Set `--mds-content-divider-length` on the divider to control the horizontal width or vertical height. Percentage lengths need an appropriately sized container; use a definite parent height for a vertical percentage length.

```js
{
  orientation: 'Vertical',
  htmlAttributes: {
    style: '--mds-content-divider-length: 60px;'
  }
}
```

`--mds-content-divider-color` defaults to `--mds-border-brand-neutral-low`; `--mds-content-divider-thickness` defaults to `1px`. Preserve the design's line treatment unless the application requires an intentional variation.

Both orientations render an `<hr aria-hidden="true">`. Use headings and semantic grouping to communicate structure; this visual divider does not supply an accessible content hierarchy. No JavaScript is required.
