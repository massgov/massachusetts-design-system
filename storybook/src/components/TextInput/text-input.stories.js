import '@massds/mds-components/text-input.css';
import { textInputExampleData } from '../../../../packages/components/src/text-input/text-input.data.js';
import { renderTextInput } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

let previewId = 0;

function renderPlayground(args) {
  const preview = document.createElement('div');

  preview.style.inlineSize = '260px';
  preview.style.maxInlineSize = '100%';
  preview.innerHTML = renderTextInput({ ...args, id: `${args.id || 'text-input'}-${++previewId}` });

  return preview;
}

const textInputControls = {
  id: {
    control: 'text',
    description: 'Unique input ID. An ID is generated when this is empty.'
  },
  htmlAttributes: {
    control: 'object',
    description: 'Additional input attributes such as name, autocomplete, and data-* attributes. Set schema fields as top-level options. Additional aria-describedby IDs are appended to the generated IDs. Use error to set aria-invalid.'
  },
  label: {
    control: 'text',
    table: { category: controlCategories.content }
  },
  required: {
    control: 'boolean',
    table: { category: controlCategories.design }
  },
    helpText: {
    control: 'text',
    table: { category: controlCategories.content }
  },
  type: {
    control: 'select',
    options: ['text', 'email', 'number', 'password', 'search', 'tel', 'url'],
    table: { category: controlCategories.design }
  },
  error: {
    control: 'boolean',
    table: { category: controlCategories.design }
  },
  errorMessage: {
    if: { arg: 'error', eq: true },
    control: 'text',
    table: { category: controlCategories.design }
  },
  disabled: {
    control: 'boolean',
    table: { category: controlCategories.design }
  },
  placeholder: {
    control: 'text',
    table: { category: controlCategories.content }
  },
  detailsText: {
    control: 'text',
    table: { category: controlCategories.content }
  },
  detailsContent: {
    if: { arg: 'detailsText', truthy: true },
    control: 'text',
    description: 'Supports rich text.',
    table: { category: controlCategories.content }
  }
};

const meta = {
  title: 'Components/Text Input',
  render: renderPlayground,
  argTypes: textInputControls,
  args: textInputExampleData,
  parameters: {
    layout: 'padded'
  }
};

export default meta;

export const Playground = {};
