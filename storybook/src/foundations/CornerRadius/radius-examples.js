export const radiusScale = [
  { size: 'xs', value: '0.125rem (2px)', uses: 'Checkboxes' },
  { size: 'sm', value: '0.25rem (4px)', uses: 'Badges, chips, tooltips' },
  { size: 'md', value: '0.5rem (8px)', uses: 'Buttons, text inputs, inline messages, toasts' },
  { size: 'max', value: '999px', uses: 'Radio buttons, switches' }
];

export const radiusCodeTabs = [
  {
    label: 'Utility classes (HTML)',
    language: 'html',
    code: `<div class="mds-radius-xs">Extra small radius</div>
<div class="mds-radius-sm">Small radius</div>
<div class="mds-radius-md">Medium radius</div>
<div class="mds-radius-max">Maximum radius</div>`
  },
  {
    label: 'Custom classes (CSS)',
    language: 'css',
    code: `.example-xs {
  border-radius: var(--mds-radius-xs);
}

.example-sm {
  border-radius: var(--mds-radius-sm);
}

.example-md {
  border-radius: var(--mds-radius-md);
}

.example-max {
  border-radius: var(--mds-radius-max);
}`
  },
  {
    label: 'Custom classes (HTML)',
    language: 'html',
    code: `<div class="example-xs">Extra small radius</div>
<div class="example-sm">Small radius</div>
<div class="example-md">Medium radius</div>
<div class="example-max">Maximum radius</div>`
  }
];
