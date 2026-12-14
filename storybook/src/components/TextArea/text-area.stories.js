import '@massds/mds-components/text-area.css';
import { textAreaDefaults } from '../../../../packages/components/src/text-area/text-area.data.js';
import { renderTextArea } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

let previewId = 0;

function renderPlayground(args) {
  const preview = document.createElement('div');
  preview.innerHTML = renderTextArea({ ...args, id: `${args.id}-${++previewId}` });
  return preview;
}

const contentControl = { control: 'text', table: { category: controlCategories.content } };
const htmlControl = { control: 'text', table: { category: controlCategories.html } };

export default {
  title: 'Components/Text Area',
  render: renderPlayground,
  args: textAreaDefaults,
  argTypes: {
    label: { ...contentControl, description: 'Associated label rendered by the shared Input wrapper.' },
    value: { ...contentControl, description: 'Initial text. People can edit this value in the preview.' },
    placeholder: contentControl,
    helpText: contentControl,
    detailsLabel: { ...contentControl, description: 'Text for the shared Input wrapper Details toggle.' },
    detailsContent: { ...contentControl, description: 'Trusted HTML for the optional Details toggle. Set its label and content to display it.' },
    error: { ...contentControl, description: 'Error message shown below the field by the shared Input wrapper and associated with it. Suppressed when disabled.' },
    required: { control: 'boolean', table: { category: controlCategories.html } },
    disabled: { control: 'boolean', table: { category: controlCategories.html } },
    rows: { control: { type: 'number', min: 1, step: 1 }, table: { category: controlCategories.html } },
    id: htmlControl,
    name: htmlControl
  },
  parameters: { layout: 'padded' }
};

export const Playground = {};
