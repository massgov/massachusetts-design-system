import { renderContentDivider } from '../../utils/component-renderers.js';

// Include the parent layout in both the preview and copyable adoption markup.
export function renderContentDividerExample(args = {}) {
  const vertical = args.orientation === 'Vertical';
  const layout = vertical
    ? 'display: flex; align-items: center; gap: var(--mds-space-2xs);'
    : 'display: flex; flex-direction: column; gap: var(--mds-space-2xs);';
  const contentStyle = vertical ? ' style="flex: 1; min-width: 0; overflow-wrap: anywhere;"' : '';

  return `<div style="${layout}">
  <div class="mds-text-body"${contentStyle}>Content before the divider</div>
  ${renderContentDivider(args)}
  <div class="mds-text-body"${contentStyle}>Content after the divider</div>
</div>`;
}
