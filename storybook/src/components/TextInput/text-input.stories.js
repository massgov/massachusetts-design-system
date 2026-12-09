import '@massds/mds-components/text-input.css';
import { textInputExampleData } from '../../../../packages/components/src/text-input/text-input.data.js';
import { renderTextInput } from '../../utils/component-renderers.js';
import { controlCategories } from '../../utils/controlCategories.js';

let previewId = 0;

function renderPlayground(args) {
  const preview = document.createElement('div');

  preview.style.inlineSize = '260px';
  preview.style.maxInlineSize = '100%';
  preview.innerHTML = renderTextInput({ ...args, id: `${args.id}-${++previewId}` });

  return preview;
}

const textInputControls = {
  id: {
    control: 'text',
    description: 'Use a unique input ID on each page to associate its label and supporting text.',
    table: { category: controlCategories.html }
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
